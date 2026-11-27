import Link from "next/link";
import type { Promo } from "@/data/home";

/** A drawn promo banner (gradient + text + big icon); no photo needed. */
export function PromoBanner({ promo, size = "lg" }: { promo: Promo; size?: "lg" | "sm" }) {
  const Icon = promo.icon;
  const large = size === "lg";
  return (
    <Link
      href={promo.href}
      className="group relative flex h-full w-full overflow-hidden"
      style={{ background: promo.background, color: promo.color }}
    >
      <span aria-hidden="true" className="absolute -right-12 -bottom-20 size-64 rounded-full bg-white/15" />
      <span aria-hidden="true" className="absolute top-[-3rem] right-40 size-32 rounded-full bg-white/10" />
      <span className={`relative z-10 flex max-w-[68%] flex-col justify-center ${large ? "gap-2 p-6 md:px-12" : "gap-1 px-5 py-3"}`}>
        <span className={large ? "text-2xl leading-tight font-bold md:text-4xl" : "text-xl leading-tight font-bold uppercase"}>
          {promo.title}
        </span>
        <span className={large ? "text-base md:text-lg md:leading-6" : "text-sm"}>{promo.subtitle}</span>
        {large && (
          <span className="mt-2 inline-flex w-fit rounded-full border-2 border-current px-4 py-1.5 text-base font-medium transition-transform duration-200 group-hover:translate-x-1">
            {promo.cta} →
          </span>
        )}
      </span>
      <Icon
        aria-hidden="true"
        strokeWidth={1.25}
        className={`absolute top-1/2 -translate-y-1/2 opacity-90 ${large ? "right-6 size-24 md:right-14 md:size-40" : "right-4 size-14"}`}
      />
    </Link>
  );
}
