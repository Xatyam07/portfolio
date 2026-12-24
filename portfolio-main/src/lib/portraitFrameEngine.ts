/**
 * Bounded, direction-aware ImageBitmap frame engine for the V8 Canvas portrait.
 * Prevents preloading all 240 RGBA frames (~844 MiB) by maintaining an adaptive
 * LRU cache (24 frames on desktop, 10 on mobile) with nearest-frame fallback.
 */

export const TOTAL_PORTRAIT_FRAMES = 240;

export interface FrameEngineOptions {
  isMobile: boolean;
  onFrameReady?: (index: number) => void;
}

export class PortraitFrameEngine {
  private readonly totalFrames = TOTAL_PORTRAIT_FRAMES;
  private readonly maxCacheSize: number;
  private readonly maxConcurrent: number;
  private readonly basePath: string;
  private readonly cache = new Map<number, ImageBitmap>();
  private readonly inFlight = new Map<number, Promise<ImageBitmap | null>>();
  private activeLoads = 0;
  private lastRequested = 0;
  private direction: 1 | -1 = 1;
  private disposed = false;
  private onFrameReady?: (index: number) => void;

  constructor(options: FrameEngineOptions) {
    this.maxCacheSize = options.isMobile ? 10 : 24;
    this.maxConcurrent = options.isMobile ? 2 : 3;
    this.basePath = options.isMobile
      ? "/animations/portrait-v8/mobile"
      : "/animations/portrait-v8/desktop";
    this.onFrameReady = options.onFrameReady;
  }

  public getFrameUrl(index: number): string {
    const clamped = this.clampIndex(index);
    return `${this.basePath}/frame-${String(clamped).padStart(4, "0")}.webp`;
  }

  public clampIndex(index: number): number {
    return Math.min(this.totalFrames - 1, Math.max(0, Math.round(index)));
  }

  public getCachedCount(): number {
    return this.cache.size;
  }

  /**
   * Returns the exact cached ImageBitmap if present (touching LRU),
   * otherwise schedules loading and returns the nearest cached fallback.
   */
  public getFrameOrNearest(index: number): {
    bitmap: ImageBitmap | null;
    exact: boolean;
    resolvedIndex: number;
  } {
    const target = this.clampIndex(index);
    if (target !== this.lastRequested) {
      this.direction = target >= this.lastRequested ? 1 : -1;
      this.lastRequested = target;
    }

    const hit = this.cache.get(target);
    if (hit) {
      // Refresh LRU order
      this.cache.delete(target);
      this.cache.set(target, hit);
      this.prefetchNeighbors(target);
      return { bitmap: hit, exact: true, resolvedIndex: target };
    }

    // Prioritize loading target, then prefetch neighbors
    void this.loadFrame(target, true);
    this.prefetchNeighbors(target);

    // Nearest available frame fallback (prevents blank frames during fast scroll)
    let bestIdx = -1;
    let bestDist = Infinity;
    for (const cachedIdx of this.cache.keys()) {
      const dist = Math.abs(cachedIdx - target);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = cachedIdx;
      }
    }

    if (bestIdx >= 0) {
      return {
        bitmap: this.cache.get(bestIdx) ?? null,
        exact: false,
        resolvedIndex: bestIdx,
      };
    }

    return { bitmap: null, exact: false, resolvedIndex: -1 };
  }

  public async preloadInitial(): Promise<ImageBitmap | null> {
    const first = await this.loadFrame(0, true);
    // Lightly warm the first few frames without blocking
    for (let i = 1; i <= 4; i++) {
      void this.loadFrame(i, false);
    }
    return first;
  }

  private prefetchNeighbors(center: number): void {
    const offsets =
      this.direction === 1 ? [1, 2, 3, -1] : [-1, -2, -3, 1];
    for (const offset of offsets) {
      const neighbor = center + offset;
      if (neighbor >= 0 && neighbor < this.totalFrames && !this.cache.has(neighbor)) {
        void this.loadFrame(neighbor, false);
      }
    }
  }

  private async loadFrame(
    index: number,
    highPriority: boolean
  ): Promise<ImageBitmap | null> {
    if (this.disposed) return null;
    if (this.cache.has(index)) return this.cache.get(index) ?? null;
    const existing = this.inFlight.get(index);
    if (existing) return existing;

    if (!highPriority && this.activeLoads >= this.maxConcurrent) {
      return null;
    }

    const promise = (async () => {
      this.activeLoads++;
      try {
        const res = await fetch(this.getFrameUrl(index), {
          cache: "force-cache",
          priority: highPriority ? "high" : "low",
        } as RequestInit);
        if (!res.ok || this.disposed) return null;
        const blob = await res.blob();
        if (this.disposed) return null;

        let bitmap: ImageBitmap;
        if (typeof createImageBitmap === "function") {
          bitmap = await createImageBitmap(blob);
        } else {
          return null;
        }

        if (this.disposed) {
          bitmap.close?.();
          return null;
        }

        this.insertIntoCache(index, bitmap);
        if (Math.abs(index - this.lastRequested) <= 2 || index === 0) {
          this.onFrameReady?.(index);
        }
        return bitmap;
      } catch {
        return null;
      } finally {
        this.activeLoads = Math.max(0, this.activeLoads - 1);
        this.inFlight.delete(index);
      }
    })();

    this.inFlight.set(index, promise);
    return promise;
  }

  private insertIntoCache(index: number, bitmap: ImageBitmap): void {
    if (this.cache.has(index)) {
      const prev = this.cache.get(index);
      if (prev && prev !== bitmap) prev.close?.();
      this.cache.delete(index);
    }
    this.cache.set(index, bitmap);

    while (this.cache.size > this.maxCacheSize) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey === undefined) break;
      // Never evict frame 0 if we can evict another frame, or evict oldest
      const oldest = this.cache.get(oldestKey);
      oldest?.close?.();
      this.cache.delete(oldestKey);
    }
  }

  public dispose(): void {
    this.disposed = true;
    for (const bmp of this.cache.values()) {
      bmp.close?.();
    }
    this.cache.clear();
    this.inFlight.clear();
  }
}

/**
 * Responsive framing algorithm for drawing 16:9 portrait frames onto any viewport
 * without stretching, clipping hair, or obscuring left-side editorial typography.
 */
export function drawPortraitFrame(
  ctx: CanvasRenderingContext2D,
  bitmap: ImageBitmap,
  canvasWidth: number,
  canvasHeight: number
): void {
  const sw = bitmap.width;
  const sh = bitmap.height;
  if (!sw || !sh || !canvasWidth || !canvasHeight) return;

  const scale = Math.max(canvasWidth / sw, canvasHeight / sh);
  const drawW = sw * scale;
  const drawH = sh * scale;

  const aspect = canvasWidth / canvasHeight;
  // Subject is positioned center-right (~57% X) in the 1280x720 source.
  // On wide viewports preserve left negative space; on portrait viewports center subject.
  const focalX = aspect < 0.85 ? 0.62 : aspect < 1.2 ? 0.56 : 0.48;
  const focalY = 0.14;

  const dx = Math.min(0, Math.max(canvasWidth - drawW, (canvasWidth - drawW) * focalX));
  const dy = Math.min(0, Math.max(canvasHeight - drawH, (canvasHeight - drawH) * focalY));

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(bitmap, dx, dy, drawW, drawH);
}
