import Link from "next/link";
import { categories } from "@/data/categories";
import { SectionCard } from "./SectionCard";

const cols = Math.ceil(categories.length / 2);
/** grid-flow-col fills top-bottom first; reorder so row 1 reads categories 1…10 left to right. */
const ordered = categories.map((_, i) => categories[(i % 2) * cols + Math.floor(i / 2)]).filter(Boolean);

/** Two rows of category tiles; scrolls sideways when narrower than 10 columns. */
export function CategoryGrid() {
  return (
    <SectionCard id="categories" title="Categories">
      <ul className="no-scrollbar grid auto-cols-[100px] grid-flow-col grid-rows-2 overflow-x-auto sm:auto-cols-[120px] xl:auto-cols-fr">
        {ordered.map(({ slug, name, icon: Icon, tone }) => (
          <li key={slug} className="border-r border-b border-line">
            <Link
              href={`/search?category=${slug}`}
              className="relative flex h-[150px] flex-col items-center gap-2.5 px-2 pt-4 text-center text-base text-ink transition-shadow duration-100 hover:z-10 hover:shadow-hover"
            >
              <span
                className="grid size-[70px] shrink-0 place-items-center rounded-full sm:size-[84px]"
                style={{ backgroundColor: `${tone}14`, color: tone }}
              >
                <Icon className="size-9 sm:size-10" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="line-clamp-2 leading-4">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
