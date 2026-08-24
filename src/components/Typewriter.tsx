"use client";

import { useEffect, useState } from "react";

const roles = [
  "Software Development Specialist",
  "Full-Stack Developer",
  "Enterprise Systems Builder",
];

export default function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[index];
    const isComplete = !deleting && text === full;
    const isEmpty = deleting && text === "";
    const delay = isComplete ? 1200 : deleting ? 40 : 70;

    const timeout = setTimeout(() => {
      if (isComplete) {
        setDeleting(true);
        return;
      }
      if (isEmpty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
        return;
      }
      setText(
        deleting
          ? full.slice(0, text.length - 1)
          : full.slice(0, text.length + 1)
      );
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, deleting, index]);

  return (
    <span>
      {text}
      <span className="ml-0.5 inline-block h-[0.9em] w-[2px] animate-pulse bg-current align-[-0.05em]" />
    </span>
  );
}
