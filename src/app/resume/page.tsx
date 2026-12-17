import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import SkillGroups from "@/components/SkillGroups";
import TimelineItem from "@/components/TimelineItem";
import CvActions from "@/components/CvActions";
import {
  skillGroups,
  workingExperience,
  educationExperience,
  information,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume",
  description: "Skills, work experience, and education of Abenezer Tamene.",
};

export default function ResumePage() {
  return (
    <>
      <section className="section-padding">
        <div className="container-custom">
          <div className="card mb-12 flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Resume / CV
              </p>
              <h1 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                {information.name}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                {information.title}
              </p>
            </div>
            <CvActions showResumeLink={false} />
          </div>

          <SectionTitle
            eyebrow="Skills & Technologies"
            title="Modern full-stack toolkit"
          />
          <SkillGroups groups={skillGroups} />
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <SectionTitle eyebrow="Experience" title="Resume" />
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
