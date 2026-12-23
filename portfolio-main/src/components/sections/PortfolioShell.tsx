"use client";

import { usePortfolioMode } from "~/components/providers/ModeProvider";
import { Hero } from "~/components/sections/Hero";
import { VenueVerseFlagship } from "~/components/sections/VenueVerseFlagship";
import { EngineeringCommandCentre } from "~/components/sections/EngineeringCommandCentre";
import { Projects } from "~/components/sections/Projects";
import { Experience } from "~/components/sections/Experience";
import { Certificate } from "~/components/sections/Certificate";
import { ContactSection } from "~/components/sections/ContactSection";
import { RecruiterModeView } from "~/components/sections/RecruiterModeView";
import type { GitHubProfile, GitHubRepo } from "~/lib/github";

interface PortfolioShellProps {
  githubProfile: GitHubProfile;
  githubRepos: GitHubRepo[];
}

export function PortfolioShell({
  githubProfile,
  githubRepos,
}: PortfolioShellProps) {
  const { mode } = usePortfolioMode();

  if (mode === "recruiter") {
    return <RecruiterModeView />;
  }

  return (
    <>
      <Hero />
      <VenueVerseFlagship />
      <EngineeringCommandCentre
        githubProfile={githubProfile}
        githubRepos={githubRepos}
      />
      <Projects />
      <Experience />
      <Certificate />
      <ContactSection />
    </>
  );
}
