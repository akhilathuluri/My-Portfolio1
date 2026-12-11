import React from "react";
import Link from "next/link";
import { Clock, Mail, ArrowRight } from "lucide-react";

interface TareReleaseStatusProps {
  className?: string;
}

export default function TareReleaseStatus({
  className = "",
}: TareReleaseStatusProps) {
  return (
    <div
      className={`inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 rounded-2xl bg-[#0e0e11] border border-white/10 px-4 py-3 sm:px-5 sm:py-2.5 shadow-lg ${className}`}
    >
      <div className="flex items-center gap-2 text-xs font-mono">
        <Clock size={14} className="text-neutral-400 shrink-0" />
        <span className="font-semibold text-neutral-100 tracking-wide uppercase">
          Coming Soon
        </span>
      </div>

      <div className="hidden sm:block h-4 w-px bg-white/10" />

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <span className="text-xs text-neutral-400">
          Want a test version?
        </span>
        <a
          href="mailto:8309889800a@gmail.com?subject=Tare%20Test%20Version%20Request"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/25 text-xs font-medium text-neutral-100 transition-all"
        >
          <Mail size={12} />
          <span>Contact via Email</span>
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400 hover:text-white transition-colors px-1.5 py-1"
        >
          <span>Contact form</span>
          <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}
