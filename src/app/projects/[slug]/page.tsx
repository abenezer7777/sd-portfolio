import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  CheckCircle2,
  Server,
  Layers,
  TrendingUp,
  Globe,
} from "lucide-react";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.subtitle,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const detail = project.detail;

  return (
    <article className="section-padding">
      <div className="container-custom">
        <Link
          href="/projects"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        <header className="mb-8">
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            {project.title}
          </h1>
          {detail && (
            <p className="mt-2 text-accent">{detail.role}</p>
          )}
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            {project.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <ExternalLink size={18} /> Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Github size={18} /> Source Code
              </a>
            )}
          </div>
          {project.liveUrl && (
            <p className="mt-3 text-sm text-muted">
              Live online:{" "}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent hover:underline"
              >
                {project.liveUrl.replace("https://", "")}
              </a>
            </p>
          )}
        </header>

        {project.imageUrl && (
          <div className="card mb-8 overflow-hidden">
            <img
              src={project.imageUrl}
              alt={`${project.title} screenshot`}
              className="aspect-[16/8] w-full object-cover object-top"
            />
          </div>
        )}

        <div className="mb-8 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-accent bg-accent-soft px-3 py-1 text-sm text-accent"
            >
              {tech}
            </span>
          ))}
        </div>

        {detail && (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <section className="card p-6">
                <h2 className="mb-4 font-display text-xl font-semibold">Overview</h2>
                <p className="leading-relaxed text-muted">{detail.overview}</p>
              </section>

              <section className="card p-6">
                <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold">
                  <CheckCircle2 size={20} className="text-accent" /> Key Features
                </h2>
                <ul className="space-y-3">
                  {detail.keyFeatures.map((feature, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              {detail.architectureHighlights && (
                <section className="card p-6">
                  <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold">
                    <Layers size={20} className="text-accent" /> Architecture Highlights
                  </h2>
                  <ul className="space-y-3">
                    {detail.architectureHighlights.map((item, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <div className="space-y-8">
              <section className="card p-6">
                <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
                  <Server size={18} className="text-accent" /> Tech Stack
                </h2>
                <div className="space-y-3">
                  {detail.techStackTable.map((row) => (
                    <div key={row.layer}>
                      <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                        {row.layer}
                      </p>
                      <p className="mt-0.5 text-sm text-muted">{row.technologies}</p>
                    </div>
                  ))}
                </div>
              </section>

              {detail.scaleMetrics && (
                <section className="card p-6">
                  <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
                    <TrendingUp size={18} className="text-accent" /> Scale & Metrics
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {detail.scaleMetrics.map((metric) => (
                      <div key={metric.label} className="rounded-lg border p-3 text-center">
                        <p className="font-display text-lg font-bold text-accent">{metric.value}</p>
                        <p className="mt-1 text-xs text-muted">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {detail.deploymentUrl && (
                <section className="card p-6">
                  <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold">
                    <Globe size={18} className="text-accent" /> Deployment
                  </h2>
                  <a
                    href={detail.deploymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={14} /> {detail.deploymentUrl.replace("https://", "")}
                  </a>
                </section>
              )}
            </div>
          </div>
        )}

        {!detail && (
          <div className="card p-6">
            <p className="leading-relaxed text-muted">{project.subtitle}</p>
          </div>
        )}
      </div>
    </article>
  );
}
