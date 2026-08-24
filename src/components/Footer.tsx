import Link from "next/link";
import SocialIcons from "@/components/SocialIcons";
import { information } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t py-10">
      <div className="container-custom flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="font-display text-lg font-bold">
            Abenezer<span className="text-accent">.</span>
          </p>
          <p className="mt-1 max-w-md text-sm text-muted">
            {information.title} — building production systems at Ethio Telecom.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <SocialIcons size={16} />
          <div className="flex flex-wrap gap-4 text-sm text-muted">
            <Link href="/projects" className="hover:text-accent">
              Projects
            </Link>
            <Link href="/resume" className="hover:text-accent">
              Resume
            </Link>
            <Link href="/contact" className="hover:text-accent">
              Contact
            </Link>
          </div>
          <p className="text-xs text-muted">© {year} Abenezer Tamene</p>
        </div>
      </div>
    </footer>
  );
}
