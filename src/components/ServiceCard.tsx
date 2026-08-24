import { Code, Network, Shield } from "lucide-react";
import type { Service } from "@/lib/types";

const iconMap: Record<string, typeof Code> = {
  code: Code,
  network: Network,
  shield: Shield,
};

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon] ?? Code;
  return (
    <div className="card p-6 transition-transform duration-300 hover:-translate-y-1">
      <div className="mb-4 inline-flex rounded-xl border border-accent bg-accent-soft p-3 text-accent">
        <Icon size={24} />
      </div>
      <h3 className="mb-2 font-display text-lg font-semibold">{service.title}</h3>
      <p className="text-sm leading-relaxed text-muted">{service.details}</p>
    </div>
  );
}
