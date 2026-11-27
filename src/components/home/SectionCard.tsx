import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

/** White home-page panel with an uppercase title row and optional "See All" link. */
export function SectionCard({
  id,
  title,
  seeAllHref,
  className = "",
  children,
}: {
  id: string;
  title: ReactNode;
  seeAllHref?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`page-container mt-5 scroll-mt-4 ${className}`}>
      <div className="bg-white shadow-card">
        <div className="flex h-[60px] items-center justify-between border-b border-line px-5">
          <h2 id={`${id}-title`} className="flex items-center gap-3 text-base font-medium uppercase text-ink-3">
            {title}
          </h2>
          {seeAllHref && (
            <Link href={seeAllHref} className="flex items-center gap-0.5 text-base text-brand-strong hover:opacity-80">
              See All <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
