import { Preloader } from "~/components/ui/Preloader";
import { Hero } from "~/components/sections/Hero";
import { MetroJourney } from "~/components/sections/MetroJourney";
import { Projects } from "~/components/sections/Projects";
import { EngineeringDesk } from "~/components/sections/EngineeringDesk";
import { ContactFooter } from "~/components/sections/ContactFooter";

import { getProfileImages } from "~/lib/profile";
import { getGitHubSummary } from "~/lib/github";

export default async function Home() {
  const profileImages = getProfileImages();
  const githubData = await getGitHubSummary();

  return (
    <>
      <Preloader />
      <Hero profileImage={profileImages[0]} />
      <MetroJourney />
      <Projects />
      <EngineeringDesk githubProfile={githubData.profile} />
      <ContactFooter />
    </>
  );
}
