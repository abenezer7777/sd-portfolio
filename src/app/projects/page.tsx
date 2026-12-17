import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Enterprise full-stack projects by Abenezer Tamene for Ethio Telecom.",
};

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Portfolio"
          title="Featured live projects"
          subtitle="Enterprise applications built for Ethio Telecom"
        />
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        {others.length > 0 && (
          <>
            <h3 className="mb-6 mt-12 font-display text-xl font-semibold">
              Other Projects
            </h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {others.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
