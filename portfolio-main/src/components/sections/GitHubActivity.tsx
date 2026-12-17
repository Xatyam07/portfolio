import { Github, Star, GitFork, ExternalLink, Code } from "lucide-react";
import type { GitHubProfile, GitHubRepo } from "~/lib/github";
import { SectionHeading } from "~/components/ui/SectionHeading";

interface GitHubActivityProps {
  profile: GitHubProfile;
  repos: GitHubRepo[];
}

export function GitHubActivity({ profile, repos }: GitHubActivityProps) {
  return (
    <section id="github" className="py-16 md:py-24 px-4 md:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Open Source & Repositories"
          title="GitHub Engineering"
          subtitle="Live public repositories, languages, and engineering activity from github.com/Xatyam07"
        />

        {/* Profile Summary Strip */}
        <div className="mb-6 ei-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--ei-accent-primary)]/40 bg-[var(--ei-accent-primary)]/10 text-[var(--ei-accent-primary)]">
              <Github size={22} />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[var(--ei-text-primary)]">
                @{profile.login}
              </p>
              <p className="font-mono text-xs text-[var(--ei-text-secondary)]">
                {profile.public_repos} Public Repositories &middot;{" "}
                {profile.followers} Followers &middot; {profile.following}{" "}
                Following
              </p>
            </div>
          </div>

          <a
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-4 py-2 text-xs font-medium text-[var(--ei-text-primary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-accent-primary)] transition-colors"
          >
            View GitHub Profile
            <ExternalLink size={14} />
          </a>
        </div>

        {/* Repositories Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="ei-card ei-card-hover flex flex-col justify-between rounded-2xl p-5 group"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-semibold text-[var(--ei-text-primary)] group-hover:text-[var(--ei-accent-primary)] transition-colors truncate">
                    {repo.name}
                  </span>
                  <ExternalLink
                    size={14}
                    className="shrink-0 text-[var(--ei-text-secondary)] group-hover:text-[var(--ei-accent-primary)]"
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ei-text-secondary)] line-clamp-2">
                  {repo.description || "Public software engineering repository."}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--ei-border)] pt-3 font-mono text-[11px] text-[var(--ei-text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <Code size={12} className="text-[var(--ei-accent-primary)]" />
                  {repo.language ?? "Repository"}
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star size={12} />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork size={12} />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
