import { personalInfo } from "~/data/personal";

export function Footer() {
  return (
    <footer className="border-t border-[#24242B] bg-[#0B0B0F] py-8 px-5 md:px-10">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] tracking-[0.15em] text-[#A4A4A9]">
        <p className="text-[#F4F2EA]/80">
          Designed with intention. Engineered for reality.
        </p>
        <p className="uppercase">
          SM<span className="text-[#FF7138]">.</span> &mdash; Kanpur, India
        </p>
        <div className="flex items-center gap-5 uppercase">
          <a
            href={personalInfo.resumeUrl}
            download="Satyam_Mishra_Resume.pdf"
            className="text-[#FF7138] hover:underline"
          >
            Resume
          </a>
          {personalInfo.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F2EA] transition-colors"
            >
              {social.platform}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
