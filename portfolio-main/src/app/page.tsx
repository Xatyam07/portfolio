import { Preloader } from "~/components/ui/Preloader";
import { Hero } from "~/components/sections/Hero";
import { MetroJourney } from "~/components/sections/MetroJourney";
import { Projects } from "~/components/sections/Projects";
import { EngineeringDesk } from "~/components/sections/EngineeringDesk";
import { ContactFooter } from "~/components/sections/ContactFooter";

import { getGitHubSummary } from "~/lib/github";

export default async function Home() {
  const githubData = await getGitHubSummary();

  return (
    <>
      <Preloader />
      <Hero profileImage="/profile/hero-cinematic.webp" />
      <MetroJourney />
      <Projects />
      <EngineeringDesk githubProfile={githubData.profile} />
      <ContactFooter recruiterImage="/profile/recruiter-formal.webp" />
    </>
  );
}
