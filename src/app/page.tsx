"use client";

import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";
import SocialIcons from "@/components/SocialIcons";
import ProjectCard from "@/components/ProjectCard";
import Typewriter from "@/components/Typewriter";
import ServiceCard from "@/components/ServiceCard";
import SkillGroups from "@/components/SkillGroups";
import {
  information,
  impactStats,
  projects,
  services,
  skillGroups,
} from "@/lib/data";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-2 md:pb-16 md:pt-4">
        <div className="container-custom relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <div className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border bg-[var(--card)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {information.availability}
              </div>
              <p className="animate-fade-up mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Ethio Telecom · Addis Ababa
              </p>
              <h1 className="animate-fade-up font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                <span className="block">Hi, I am</span>
                <span className="mt-1 block whitespace-nowrap">{information.name}</span>
                <span className="mt-3 block min-h-[1.2em] text-2xl font-semibold text-accent md:text-4xl">
                  <Typewriter />
                </span>
              </h1>
              <p className="animate-fade-up-delay mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                {information.tagline}
              </p>
              <div className="animate-fade-up-delay-2 mt-8 flex flex-col items-start gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Link href="/projects" className="btn-primary whitespace-nowrap">
                    View My Work <ArrowRight size={18} />
                  </Link>
                  <a
                    href={information.cvfile}
                    className="btn-secondary whitespace-nowrap"
                    download="Abenezer_Tamene_Software_Engineering_CV.pdf"
                  >
                    Download CV <Download size={18} />
                  </a>
                </div>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                >
                  View Resume <ArrowRight size={16} />
                </Link>
              </div>
              <div className="animate-fade-up-delay-2 mt-8">
                <SocialIcons size={18} />
              </div>
            </div>

            <div className="animate-fade-up-delay relative mx-auto w-full max-w-md">
              <div className="card overflow-hidden p-3">
                <img
                  src={information.photoUrl}
                  alt={`${information.name}, software development specialist`}
                  className="aspect-[4/5] w-full rounded-xl object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border bg-[var(--card)] px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <MapPin size={16} className="shrink-0 text-accent" />
                  Addis Ababa
                </div>
                <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-accent">
                  {information.freelanceStatus}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-4 border-y py-10">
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
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                About
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Production systems, end to end.
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
            >
              More about me <ArrowRight size={16} />
            </Link>
          </div>
          <div className="card p-6 md:p-8">
            <p className="max-w-4xl text-base leading-relaxed text-muted">
              {information.aboutContent}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Portfolio
              </p>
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
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Skills
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Modern full-stack toolkit.
              </h2>
              <p className="mt-2 text-sm text-muted">
                Tools used to design, integrate, and ship production systems
              </p>
            </div>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
            >
              Full resume <ArrowRight size={16} />
            </Link>
          </div>
          <SkillGroups groups={skillGroups} />
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Services
          </p>
          <h2 className="mb-8 font-display text-3xl font-bold tracking-tight md:text-4xl">
            What I deliver in production.
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="card flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Contact
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight">
                Let&apos;s work together.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Open to collaboration, consulting, and full-stack roles from{" "}
                {information.address}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Let&apos;s Talk <ArrowRight size={18} />
              </Link>
              <a href={`mailto:${information.email}`} className="btn-secondary">
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
