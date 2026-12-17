import { cn } from "~/lib/cn";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16 text-center", className)}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--ei-accent-primary)]/25 bg-[var(--ei-accent-primary)]/10 px-3 py-1 font-mono text-xs font-medium tracking-wider text-[var(--ei-accent-primary)] uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-[var(--ei-text-primary)]">
        {title}
        <span className="text-[var(--ei-accent-primary)]">.</span>
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-[var(--ei-text-secondary)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
