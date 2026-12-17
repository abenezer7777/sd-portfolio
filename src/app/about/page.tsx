import type { Metadata } from "next";
import { MapPin, Phone, Mail, Globe, Languages } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import SocialIcons from "@/components/SocialIcons";
import CvActions from "@/components/CvActions";
import { information, services, reviews, impactStats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Abenezer Tamene — Software Development Specialist at Ethio Telecom.",
};

const infoItems = [
  { icon: Phone, label: "Phone", value: information.phone },
  { icon: Mail, label: "Email", value: information.email },
  { icon: MapPin, label: "Address", value: information.address },
  { icon: Globe, label: "Nationality", value: information.nationality },
  { icon: Languages, label: "Languages", value: information.language },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            eyebrow="About Me"
            title="Full-stack engineer for production telecom systems"
          />
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
            <div className="card overflow-hidden p-3">
              <img
                src={information.photoUrl}
                alt={`${information.name} portrait`}
                className="aspect-[4/5] w-full rounded-xl object-cover object-top"
              />
            </div>
            <div className="card p-6 md:p-8">
              <h3 className="mb-4 font-display text-xl font-semibold">
                I am <span className="text-accent">{information.name}</span>
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-muted">
                {information.aboutContent}
              </p>
              <p className="mb-6 text-sm leading-relaxed text-muted">
                I take ownership across frontend, backend, architecture,
                database design, integrations, security, and production
                deployment — shipping systems that serve thousands of employees
                and hundreds of thousands of customers.
              </p>
              <CvActions />
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="card p-6 md:p-8">
              <h3 className="mb-4 font-display text-xl font-semibold">
                Personal Info
              </h3>
              <ul className="space-y-3">
                {infoItems.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-3 text-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent text-accent">
                      <Icon size={16} />
                    </span>
                    <span className="font-medium">{label}:</span>
                    <span className="text-muted">{value}</span>
                  </li>
                ))}
                <li className="flex items-center gap-3 text-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent text-accent">
                    <Globe size={16} />
                  </span>
                  <span className="font-medium">Freelance:</span>
                  <span className="text-muted">{information.freelanceStatus}</span>
                </li>
              </ul>
              <div className="mt-6">
                <p className="mb-3 text-sm font-medium">Find me on:</p>
                <SocialIcons size={18} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {impactStats.map((stat) => (
                <div key={stat.label} className="card p-4 text-center">
                  <p className="font-display text-xl font-bold text-accent md:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <SectionTitle
            eyebrow="Services"
            title="What I deliver in production environments"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <SectionTitle
            eyebrow="Appreciation"
            title="From the people who shipped with me"
            subtitle="Notes from Ethio Telecom stakeholders on the live teleSIM platform"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.id} className="card flex h-full flex-col p-6">
                <p className="mb-4 text-sm leading-relaxed text-muted">
                  &ldquo;{review.content}&rdquo;
                </p>
                <div className="mt-auto">
                  <p className="font-semibold text-accent">{review.author.name}</p>
                  <p className="text-xs text-muted">{review.author.designation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
