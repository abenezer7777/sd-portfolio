"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import ReactTyped from "react-typed";
import SocialIcons from "@/components/SocialIcons";
import ProjectCard from "@/components/ProjectCard";
import { information, impactStats, projects } from "@/lib/data";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <section className="section-padding relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <p className="animate-fade-up mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Ethio Telecom · Addis Ababa
            </p>
            <h1 className="animate-fade-up font-display text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              <span className="block">Abenezer Tamene</span>
              <span className="mt-2 block min-h-[1.2em] text-2xl font-semibold text-accent md:text-4xl">
                <ReactTyped
                  strings={[
                    "Software Development Specialist",
                    "Full-Stack Developer",
                    "Enterprise Systems Builder",
                  ]}
                  typeSpeed={55}
                  backSpeed={28}
                  loop
                />
              </span>
            </h1>
            <p className="animate-fade-up-delay mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {information.tagline}
            </p>
            <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-3">
              <Link href="/projects" className="btn-primary">
                View My Work <ArrowRight size={18} />
              </Link>
              <a href={information.cvfile} className="btn-secondary" download>
                Download CV <Download size={18} />
              </a>
            </div>
            <div className="animate-fade-up-delay-2 mt-10">
              <SocialIcons size={18} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y py-10">
        <div className="container-custom grid grid-cols-2 gap-6 md:grid-cols-4">
          {impactStats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="font-display text-2xl font-bold text-accent md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted md:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Featured work
              </h2>
              <p className="mt-2 text-sm text-muted">
                Production systems shipped for Ethio Telecom
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
            >
              All projects <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
