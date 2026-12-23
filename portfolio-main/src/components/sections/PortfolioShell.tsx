"use client";

import dynamic from "next/dynamic";
import { usePortfolioMode } from "~/components/providers/ModeProvider";
import { Hero } from "~/components/sections/Hero";
import type { GitHubProfile, GitHubRepo } from "~/lib/github";

const MetroJourney = dynamic(() =>
  import("~/components/sections/MetroJourney").then((m) => m.MetroJourney)
);
const Projects = dynamic(() =>
  import("~/components/sections/Projects").then((m) => m.Projects)
);
const TechEcosystem = dynamic(() =>
  import("~/components/sections/TechEcosystem").then((m) => m.TechEcosystem)
);
const Experience = dynamic(() =>
  import("~/components/sections/Experience").then((m) => m.Experience)
);
const Certificate = dynamic(() =>
  import("~/components/sections/Certificate").then((m) => m.Certificate)
);
const ContactSection = dynamic(() =>
  import("~/components/sections/ContactSection").then((m) => m.ContactSection)
);
const RecruiterModeView = dynamic(() =>
  import("~/components/sections/RecruiterModeView").then(
    (m) => m.RecruiterModeView
  )
);

interface PortfolioShellProps {
  githubProfile: GitHubProfile;
  githubRepos: GitHubRepo[];
}

export function PortfolioShell({}: PortfolioShellProps) {
  const { mode } = usePortfolioMode();

  if (mode === "recruiter") {
    return <RecruiterModeView />;
  }

  return (
    <>
      <Hero />
      <MetroJourney />
      <Projects />
      <TechEcosystem />
      <Experience />
      <Certificate />
      <ContactSection />
    </>
  );
}
