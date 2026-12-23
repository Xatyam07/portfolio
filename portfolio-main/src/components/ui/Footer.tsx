import { personalInfo } from "~/data/personal";

export function Footer() {
  return (
    <footer className="border-t border-[var(--ei-border)] bg-[#050811] py-8 px-4 md:px-6">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-[#94a3b8]">
          &copy; {new Date().getFullYear()} {personalInfo.name} &mdash;{" "}
          {personalInfo.title}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={personalInfo.resumeUrl}
            download="Satyam_Mishra_Resume.pdf"
            className="font-mono text-xs text-[var(--ei-cyan)] hover:underline"
          >
            Resume (PDF)
          </a>
          {personalInfo.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[#94a3b8] hover:text-[var(--ei-cyan)] transition-colors"
            >
              {social.platform}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
