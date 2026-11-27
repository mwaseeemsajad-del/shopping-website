import Link from "next/link";

/** Anais wordmark: white tile with an orange "A", then the name. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" aria-label="Anais home" className="flex shrink-0 items-center gap-2 text-white">
      <span
        aria-hidden="true"
        className={`grid place-items-center rounded-md bg-white font-bold text-brand-strong ${
          compact ? "size-8 text-xl" : "size-10 text-[26px]"
        }`}
      >
        A
      </span>
      <span className={`font-medium tracking-tight ${compact ? "text-2xl" : "text-[30px]"}`}>anais</span>
    </Link>
  );
}
