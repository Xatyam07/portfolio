export interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
}

export interface GitHubProfile {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

const FALLBACK_PROFILE: GitHubProfile = {
  login: "Xatyam07",
  public_repos: 8,
  followers: 12,
  following: 13,
  html_url: "https://github.com/Xatyam07",
};

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    name: "cyberthreatai",
    description:
      "Multimodal AI-powered cyber threat detection platform using FastAPI, NLP, and ensemble intelligence.",
    language: "Python",
    stargazers_count: 1,
    forks_count: 0,
    html_url: "https://github.com/Xatyam07/cyberthreatai",
    updated_at: "2026-06-01T00:00:00Z",
  },
  {
    name: "HomeServiceAI",
    description: "HomeSphere AI — AI-powered home services discovery and booking platform.",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/Xatyam07/HomeServiceAI",
    updated_at: "2026-10-01T00:00:00Z",
  },
  {
    name: "portfolio",
    description: "Personal software engineering portfolio built with Next.js and TypeScript.",
    language: "TypeScript",
    stargazers_count: 2,
    forks_count: 0,
    html_url: "https://github.com/Xatyam07/portfolio",
    updated_at: "2026-12-17T00:00:00Z",
  },
  {
    name: "FoodBridge-App",
    description: "Cross-platform food donation and distribution mobile application.",
    language: "Dart",
    stargazers_count: 2,
    forks_count: 0,
    html_url: "https://github.com/Xatyam07/FoodBridge-App",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    name: "Vocallab-assessment",
    description: "Real-time speech-to-text platform using React, Nhost, and Deepgram Speech AI.",
    language: "JavaScript",
    stargazers_count: 1,
    forks_count: 0,
    html_url: "https://github.com/Xatyam07/Vocallab-assessment",
    updated_at: "2026-06-01T00:00:00Z",
  },
  {
    name: "Penguin-AI",
    description: "AI engineering repository and experiments.",
    language: null,
    stargazers_count: 1,
    forks_count: 0,
    html_url: "https://github.com/Xatyam07/Penguin-AI",
    updated_at: "2026-06-01T00:00:00Z",
  },
];

export async function getGitHubSummary(): Promise<{
  profile: GitHubProfile;
  repos: GitHubRepo[];
}> {
  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/Xatyam07", {
        headers: { "User-Agent": "satyam-portfolio" },
        next: { revalidate: 3600 },
      }),
      fetch("https://api.github.com/users/Xatyam07/repos?sort=updated&per_page=6", {
        headers: { "User-Agent": "satyam-portfolio" },
        next: { revalidate: 3600 },
      }),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      return { profile: FALLBACK_PROFILE, repos: FALLBACK_REPOS };
    }

    const profileData = (await profileRes.json()) as GitHubProfile;
    const reposData = (await reposRes.json()) as GitHubRepo[];

    if (!Array.isArray(reposData) || reposData.length === 0) {
      return { profile: FALLBACK_PROFILE, repos: FALLBACK_REPOS };
    }

    return {
      profile: {
        login: profileData.login ?? FALLBACK_PROFILE.login,
        public_repos: profileData.public_repos ?? FALLBACK_PROFILE.public_repos,
        followers: profileData.followers ?? FALLBACK_PROFILE.followers,
        following: profileData.following ?? FALLBACK_PROFILE.following,
        html_url: profileData.html_url ?? FALLBACK_PROFILE.html_url,
      },
      repos: reposData.slice(0, 6),
    };
  } catch {
    return { profile: FALLBACK_PROFILE, repos: FALLBACK_REPOS };
  }
}
