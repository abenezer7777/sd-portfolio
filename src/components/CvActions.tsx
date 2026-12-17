import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { information } from "@/lib/data";

export default function CvActions({
  showResumeLink = true,
}: {
  showResumeLink?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {showResumeLink && (
        <Link href="/resume" className="btn-secondary">
          <FileText size={18} /> View Resume
        </Link>
      )}
      <a
        href={information.cvfile}
        className="btn-primary"
        download="Abenezer_Tamene_Software_Engineering_CV.pdf"
      >
        <Download size={18} /> Download CV
      </a>
    </div>
  );
}
