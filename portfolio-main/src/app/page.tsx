import { Hero } from "~/components/sections/Hero";
import { MetricsDashboard } from "~/components/sections/MetricsDashboard";
import { About } from "~/components/sections/About";
import { Projects } from "~/components/sections/Projects";
import { TechStack } from "~/components/sections/TechStack";
import { Experience } from "~/components/sections/Experience";
import Achievements from "~/components/sections/Achievements";
import { Certificate } from "~/components/sections/Certificate";
import { GitHubActivity } from "~/components/sections/GitHubActivity";
import { TerminalSection } from "~/components/sections/TerminalSection";
import { ResumeCTA } from "~/components/sections/ResumeCTA";
import { Contact } from "~/components/sections/Contact";

import { getProfileImages } from "~/lib/profile";
import { getGitHubSummary } from "~/lib/github";

export default async function Home() {
  const profileImages = getProfileImages();
  const githubData = await getGitHubSummary();

  return (
    <>
      <Hero profileImage={profileImages[0]} />

      <MetricsDashboard />

      <About profileImages={profileImages} />

      <Projects />

      <TechStack />

      <Experience />

      <Certificate />

      <Achievements />

      <GitHubActivity profile={githubData.profile} repos={githubData.repos} />

      <TerminalSection />

      <ResumeCTA />

      <Contact />
    </>
  );
}
