"use client";

import { useEffect, useRef, useState } from "react";
import type { Skill } from "@/lib/types";

export default function SkillBar({ skill }: { skill: Skill }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(skill.value);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [skill.value]);

  return (
    <div ref={ref}>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="font-medium">{skill.title}</span>
        <span className="text-muted">{skill.value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full border bg-accent-soft">
        <div
          className="h-full rounded-full bg-accent transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
