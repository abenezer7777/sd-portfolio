import type { Metadata } from "next";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import SocialIcons from "@/components/SocialIcons";
import CopyEmailButton from "@/components/CopyEmailButton";
import { contactInfo, information } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Abenezer Tamene.",
};

export default function ContactPage() {
  const email = contactInfo.emailAddress[0];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Contact"
          title="Let's work together."
          subtitle="Open to collaboration, consulting, and full-stack roles"
        />
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="card p-8">
            <div className="space-y-5">
              {contactInfo.phoneNumbers.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="flex items-center gap-4 transition-colors hover:text-accent"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent text-accent">
                    <Phone size={20} />
                  </span>
                  <div>
                    <p className="text-xs text-muted">Phone</p>
                    <p className="font-medium">{phone}</p>
                  </div>
                </a>
              ))}
              {contactInfo.emailAddress.map((item) => (
                <a
                  key={item}
                  href={`mailto:${item}`}
                  className="flex items-center gap-4 transition-colors hover:text-accent"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent text-accent">
                    <Mail size={20} />
                  </span>
                  <div>
                    <p className="text-xs text-muted">Email</p>
                    <p className="font-medium">{item}</p>
                  </div>
                </a>
              ))}
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent text-accent">
                  <MapPin size={20} />
                </span>
                <div>
                  <p className="text-xs text-muted">Address</p>
                  <p className="font-medium">{contactInfo.address}</p>
                </div>
              </div>
            </div>
            <div className="mt-8 border-t pt-6">
              <p className="mb-3 text-sm font-medium">Find me on:</p>
              <SocialIcons size={18} />
            </div>
          </div>

          <div className="card flex flex-col justify-between p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Direct reach
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold">
                {information.email}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Send a note about a role, a production system, or a
                collaboration. I usually reply from Addis Ababa.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <CopyEmailButton email={email} />
              <a href={`mailto:${email}`} className="btn-primary">
                Send Email <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
