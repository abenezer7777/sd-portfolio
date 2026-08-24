import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import SocialIcons from "@/components/SocialIcons";
import { contactInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Abenezer Tamene.",
};

export default function ContactPage() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionTitle
          title="Contact"
          subtitle="Open to collaboration, consulting, and full-stack roles"
        />
        <div className="mx-auto max-w-2xl">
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
              {contactInfo.emailAddress.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="flex items-center gap-4 transition-colors hover:text-accent"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent text-accent">
                    <Mail size={20} />
                  </span>
                  <div>
                    <p className="text-xs text-muted">Email</p>
                    <p className="font-medium">{email}</p>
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
              <p className="mb-3 text-sm font-medium">Follow me:</p>
              <SocialIcons size={18} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
