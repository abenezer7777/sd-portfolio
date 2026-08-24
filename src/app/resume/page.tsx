import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import SkillBar from "@/components/SkillBar";
import TimelineItem from "@/components/TimelineItem";
import { skills, workingExperience, educationExperience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume",
  description: "Skills, work experience, and education of Abenezer Tamene.",
};

export default function ResumePage() {
  return (
    <>
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="My Skills" />
          <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
            {skills.map((skill) => (
              <SkillBar key={skill.title} skill={skill} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <SectionTitle title="Resume" />
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold">
                <span className="h-5 w-1 rounded-full bg-accent" />
                Working Experience
              </h3>
              {workingExperience.map((item) => (
                <TimelineItem key={item.id} item={item} type="work" />
              ))}
            </div>
            <div>
              <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold">
                <span className="h-5 w-1 rounded-full bg-accent" />
                Educational Qualifications
              </h3>
              {educationExperience.map((item) => (
                <TimelineItem key={item.id} item={item} type="education" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
