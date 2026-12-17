import Link from "next/link";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  const accent = project.accent ?? "var(--accent)";
  const initials = project.title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <article className="card group overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden border-b">
        {project.imageUrl ? (
          <div
            className="h-full w-full bg-cover bg-top transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundImage: `url(${project.imageUrl})` }}
          />
        ) : (
          <div
            className="flex h-full flex-col justify-between p-5"
            style={{
              background: `linear-gradient(135deg, ${accent}22 0%, transparent 55%), linear-gradient(160deg, #0f172a 0%, #1e293b 100%)`,
            }}
          >
            <span
              className="font-display text-4xl font-bold text-white/90"
              style={{ color: accent }}
            >
              {initials}
            </span>
            <p className="max-w-[90%] text-sm font-medium text-white/80">
              {project.title}
            </p>
          </div>
        )}
        {project.featured && (
          <span
            className="absolute left-3 top-3 rounded-md px-2.5 py-1 text-xs font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            Featured
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="mb-1 font-display font-semibold transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {project.highlights.map((highlight) => (
              <span
                key={highlight}
                className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent"
              >
                {highlight}
              </span>
            ))}
          </div>
        )}
        <p className="mb-3 line-clamp-3 text-sm text-muted">{project.subtitle}</p>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md border px-2 py-0.5 text-xs text-muted"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="rounded-md border px-2 py-0.5 text-xs text-muted">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
          >
            View Details <ArrowRight size={14} />
          </Link>
          <div className="ml-auto flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
                aria-label={`Open live site ${project.liveUrl}`}
              >
                <ExternalLink size={14} /> Live
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border p-1.5 transition-colors hover:border-accent hover:text-accent"
                aria-label="GitHub repository"
              >
                <Github size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
