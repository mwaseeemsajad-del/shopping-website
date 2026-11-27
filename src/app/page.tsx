import { HeroCarousel } from "@/components/home/HeroCarousel";
import { PromoBanner } from "@/components/home/PromoBanner";
import { QuickLinks } from "@/components/home/QuickLinks";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { sideBanners } from "@/data/home";

export default function HomePage() {
  return (
    <main className="pb-10">
      <h1 className="sr-only">Anais: shop online for deals every day</h1>

      <div className="bg-white">
        <div className="page-container flex gap-1 pt-4 md:pt-7">
          <div className="h-[180px] min-w-0 flex-1 sm:h-[235px] lg:flex-[0_0_796px]">
            <HeroCarousel />
          </div>
          <div className="hidden flex-1 flex-col gap-1 lg:flex">
            {sideBanners.map((b) => (
              <div key={b.title} className="h-[115.5px]">
                <PromoBanner promo={b} size="sm" />
              </div>
            ))}
          </div>
        </div>
        <QuickLinks />
      </div>

      <CategoryGrid />
    </main>
  );
}
