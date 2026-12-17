import type { SkillGroup } from "@/lib/types";

export default function SkillGroups({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {groups.map((group, index) => (
        <article key={group.title} className="card p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold">{group.title}</h3>
            <span className="text-xs font-semibold tracking-[0.18em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-full border px-3 py-1 text-sm text-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
