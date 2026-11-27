"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { heroSlides as slides } from "@/data/home";
import { PromoBanner } from "./PromoBanner";

const AUTOPLAY_MS = 4500;

const arrow =
  "absolute top-1/2 z-20 grid h-14 w-8 -translate-y-1/2 place-items-center bg-black/20 text-white opacity-0 transition-opacity duration-200 group-hover/hero:opacity-100 focus-visible:opacity-100";

/** Auto-playing banner slider. Pauses on hover/focus, has a pause button, skips autoplay for reduced motion. */
export function HeroCarousel() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setIndex(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  useEffect(() => {
    if (!embla || !playing || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => embla.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [embla, playing, held]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Promotions"
      className="group/hero relative h-full overflow-hidden"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div ref={emblaRef} className="h-full overflow-hidden">
        <div className="flex h-full">
          {slides.map((s, i) => (
            <div
              key={s.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              className="h-full min-w-0 flex-[0_0_100%]"
            >
              <PromoBanner promo={s} />
            </div>
          ))}
        </div>
      </div>

      <button type="button" aria-label="Previous slide" onClick={() => embla?.scrollPrev()} className={`${arrow} left-0 rounded-r-xs`}>
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <button type="button" aria-label="Next slide" onClick={() => embla?.scrollNext()} className={`${arrow} right-0 rounded-l-xs`}>
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => embla?.scrollTo(i)}
            className={`size-2.5 rounded-full border border-black/10 transition-colors duration-200 ${
              i === index ? "bg-brand" : "bg-white/70 hover:bg-white"
            }`}
          />
        ))}
        <button
          type="button"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying((p) => !p)}
          className="ml-1 grid size-6 place-items-center rounded-full bg-black/25 text-white hover:bg-black/40"
        >
          {playing ? <Pause className="size-3" aria-hidden="true" /> : <Play className="size-3" aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
