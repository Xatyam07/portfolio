"use client";

import { usePortfolioMode } from "~/components/providers/ModeProvider";
import { Hero } from "~/components/sections/Hero";
import { MetroJourney } from "~/components/sections/MetroJourney";
import { Projects } from "~/components/sections/Projects";
import { TechEcosystem } from "~/components/sections/TechEcosystem";
import { Experience } from "~/components/sections/Experience";
import { Certificate } from "~/components/sections/Certificate";
import { ContactSection } from "~/components/sections/ContactSection";
import { RecruiterModeView } from "~/components/sections/RecruiterModeView";
import type { GitHubProfile, GitHubRepo } from "~/lib/github";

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
