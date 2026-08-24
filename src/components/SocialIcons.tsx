import { Github, Linkedin, Twitter, Facebook, Globe } from "lucide-react";
import { information } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  facebook: Facebook,
  website: Globe,
};

export default function SocialIcons({
  className,
  size = 20,
}: {
  className?: string;
  size?: number;
}) {
  const { socialLinks } = information;
  const entries = Object.entries(socialLinks).filter(([, url]) => url);

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {entries.map(([key, url]) => {
        const Icon = iconMap[key as keyof typeof iconMap];
        if (!Icon) return null;
        return (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border p-2 transition-colors hover:text-accent hover:border-accent"
            aria-label={key}
          >
            <Icon size={size} />
          </a>
        );
      })}
    </div>
  );
}
