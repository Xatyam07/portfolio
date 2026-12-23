import { personalInfo } from "~/data/personal";

export function Footer() {
  return (
    <footer className="border-t border-[#f5f2ea]/10 bg-[#0a0a0f] py-8 px-5 md:px-10">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] tracking-[0.16em] uppercase text-[#f5f2ea]/50">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}</p>
        <p>Kanpur, India</p>
        <div className="flex items-center gap-5">
          <a
            href={personalInfo.resumeUrl}
            download="Satyam_Mishra_Resume.pdf"
            className="text-[#f59e0b] hover:underline"
          >
            Resume
          </a>
          {personalInfo.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f5f2ea] transition-colors"
            >
              {social.platform}
            </a>
          ))}
          <span className="hidden md:inline-flex items-center gap-1.5 text-[#f5f2ea]/40">
            End of Line
            <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
          </span>
        </div>
      </div>
    </footer>
  );
}
