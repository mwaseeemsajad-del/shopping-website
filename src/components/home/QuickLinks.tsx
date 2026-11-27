import Link from "next/link";
import { quickLinks } from "@/data/home";

export function QuickLinks() {
  return (
    <nav aria-label="Shortcuts" className="page-container">
      <ul className="no-scrollbar flex overflow-x-auto py-2.5 md:justify-between">
        {quickLinks.map(({ label, href, icon: Icon, color }) => (
          <li key={label} className="w-24 shrink-0 md:w-[150px]">
            <Link
              href={href}
              className="group flex flex-col items-center gap-2 rounded-xs px-1 py-3 text-center text-sm text-ink"
            >
              <span
                className="grid size-11 place-items-center rounded-2xl border border-line bg-white transition-transform duration-200 group-hover:-translate-y-0.5"
                style={{ color }}
              >
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="line-clamp-2 leading-4">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
