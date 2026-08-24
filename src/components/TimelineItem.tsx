import type { WorkExperience, EducationExperience } from "@/lib/types";
import { Briefcase, GraduationCap } from "lucide-react";

type Item = WorkExperience | EducationExperience;

export default function TimelineItem({
  item,
  type,
}: {
  item: Item;
  type: "work" | "education";
}) {
  const isWork = type === "work";
  const title = isWork
    ? (item as WorkExperience).position
    : (item as EducationExperience).graduation;
  const subtitle = isWork
    ? (item as WorkExperience).company
    : (item as EducationExperience).university;
  const Icon = isWork ? Briefcase : GraduationCap;

  return (
    <div className="relative flex gap-4 pb-8 last:pb-0">
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent text-accent">
          <Icon size={18} />
        </div>
        <div className="mt-1 w-px flex-1" style={{ backgroundColor: "var(--border)" }} />
      </div>
      <div className="flex-1 pt-1">
        <span className="text-xs font-medium text-accent">{item.year}</span>
        <h4 className="mt-1 font-display font-semibold">{title}</h4>
        <p className="text-sm text-muted">{subtitle}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{item.details}</p>
      </div>
    </div>
  );
}
