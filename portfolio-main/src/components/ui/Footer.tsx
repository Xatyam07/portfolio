import { personalInfo } from "~/data/personal";

export function Footer() {
  return (
    <footer className="border-t border-[var(--ei-border)] py-8 px-4 md:px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-[var(--ei-text-secondary)]">
          &copy; {new Date().getFullYear()} {personalInfo.name} &middot; Built with Next.js &amp; TypeScript
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={personalInfo.resumeUrl}
            download="Satyam_Mishra_Resume.pdf"
            className="text-xs font-mono text-[var(--ei-accent-primary)] hover:underline"
          >
            Resume (PDF)
          </a>
          {personalInfo.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[var(--ei-text-secondary)] hover:text-[var(--ei-accent-primary)] transition-colors"
            >
              {social.platform}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
