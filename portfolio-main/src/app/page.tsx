import { PortfolioShell } from "~/components/sections/PortfolioShell";
import { getGitHubSummary } from "~/lib/github";

export default async function Home() {
  const githubData = await getGitHubSummary();

  return (
    <PortfolioShell
      githubProfile={githubData.profile}
      githubRepos={githubData.repos}
    />
  );
}
