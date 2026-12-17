import AchievementCard from "../ui/AchievementCard";
import { achievements } from "../../data/achievements";
import { SectionHeading } from "../ui/SectionHeading";

export default function Achievements() {
  return (
    <section id="achievements" className="py-16 md:py-24 px-4 md:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Verified Letters & Milestones"
          title="Internships & Offer Letters"
          subtitle="Documented internship offer letters and completion records across software engineering and cybersecurity"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, index) => (
            <AchievementCard key={index} achievement={achievement} />
          ))}
        </div>
      </div>
    </section>
  );
}
