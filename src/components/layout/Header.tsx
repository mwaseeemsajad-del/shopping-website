import Link from "next/link";
import { Bell, ChevronDown, CircleHelp, Globe } from "lucide-react";
import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";
import { CartButton } from "./CartButton";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { trendingKeywords } from "@/data/home";

const topLink = "transition-opacity duration-100 hover:opacity-80";
/** Vertical divider between neighbouring top-bar items. */
const divided = "border-l border-white/40 pl-2.5 first:border-l-0 first:pl-0";

export function Header() {
  return (
    <header className="on-brand bg-brand-gradient text-white">
      <div className="page-container">
        <nav aria-label="Account and help" className="flex h-[34px] items-center justify-between text-sm">
          <ul className="hidden items-center gap-2.5 md:flex">
            <li className={divided}><Link href="#" className={topLink}>Seller Centre</Link></li>
            <li className={divided}><Link href="#" className={topLink}>Start Selling</Link></li>
            <li className={divided}><Link href="#" className={topLink}>Download</Link></li>
            <li className={`${divided} flex items-center gap-1.5`}>
              <span>Follow us on</span>
              <a href="#" aria-label="Anais on Facebook" className={topLink}><FacebookIcon /></a>
              <a href="#" aria-label="Anais on Instagram" className={topLink}><InstagramIcon /></a>
            </li>
          </ul>

          <ul className="ml-auto flex items-center gap-4">
            <li className="hidden sm:block">
              <Link href="#" className={`${topLink} flex items-center gap-1`}>
                <Bell className="size-4" aria-hidden="true" /> Notifications
              </Link>
            </li>
            <li className="hidden sm:block">
              <Link href="#" className={`${topLink} flex items-center gap-1`}>
                <CircleHelp className="size-4" aria-hidden="true" /> Help
              </Link>
            </li>
            <li className="relative hidden sm:block">
              <details className="group">
                <summary className={`${topLink} flex cursor-pointer list-none items-center gap-1 [&::-webkit-details-marker]:hidden`}>
                  <Globe className="size-4" aria-hidden="true" /> English
                  <ChevronDown className="size-4 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ul className="absolute right-0 z-30 mt-2 w-36 rounded-xs bg-white py-1 text-base text-ink shadow-hover">
                  <li><button type="button" className="w-full px-4 py-2 text-left text-brand-strong">English</button></li>
                  <li><button type="button" className="w-full px-4 py-2 text-left hover:text-brand-strong">Filipino</button></li>
                </ul>
              </details>
            </li>
            <li className="flex items-center gap-2.5 font-medium">
              <Link href="/signup" className={topLink}>Sign Up</Link>
              <span aria-hidden="true" className="h-3.5 border-l border-white/40" />
              <Link href="/login" className={topLink}>Login</Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-4 pt-3 pb-3 md:items-start md:gap-10 md:pt-4">
          <div className="md:pt-0.5">
            <span className="md:hidden"><Logo compact /></span>
            <span className="hidden md:block"><Logo /></span>
          </div>

          <div className="min-w-0 flex-1">
            <SearchBar />
            <ul aria-label="Trending searches" className="mt-1.5 hidden h-4 gap-3.5 overflow-hidden text-xs md:flex">
              {trendingKeywords.map((k) => (
                <li key={k} className="shrink-0">
                  <Link href={`/search?keyword=${encodeURIComponent(k)}`} className={topLink}>{k}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:px-6 md:pt-0.5">
            <CartButton />
          </div>
        </div>
      </div>
    </header>
  );
}
