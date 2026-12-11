// AboutPhotos.tsx: Minusta-osion kuvakaruselli, yksi kuva kerrallaan.
// Sama kehys kuin aiemmalla yksittäiskuvalla (h-96 → sm:h-[520px]), joten asettelu ei muutu.
//
// Toiminta:
// - Sivusuuntainen vieritys, kuva "tarttuu" paikalleen (scroll-snap): pyyhkäisy toimii puhelimella.
// - Nuolipainikkeet kuvan päällä ja pisteet kuvan alla. Nuolinäppäimet, kun karuselli on fokuksessa.
// - Ei automaattista vaihtoa: kävijä päättää itse (WCAG 2.2.2, ei liikettä ilman lupaa).
// - Ilman JavaScriptiä kuvat ovat silti vieritettävissä, ja ensimmäinen näkyy heti.

import Image from "@/components/ui/Image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/photos";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutPhotos({ photos, label }: { photos: Photo[]; label: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  // Näkyvä kuva vierityskohdasta (pyöristys: puolivälin jälkeen seuraava)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => setIndex(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
    track.addEventListener("scroll", update, { passive: true });
    return () => track.removeEventListener("scroll", update);
  }, []);

  const go = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = Math.min(photos.length - 1, Math.max(0, i));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-[0_4px_14px_rgba(34,29,74,0.25)] transition hover:bg-accent hover:text-white disabled:pointer-events-none disabled:opacity-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div role="region" aria-roledescription="kuvakaruselli" aria-label={label}>
      <div className="relative">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Edellinen kuva" className={`${arrow} left-3`}>
          <Chevron direction="left" />
        </button>

        {/* tabIndex={0}: nuolinäppäimet vierittävät listaa (WCAG 2.1.1). Vierityspalkki piilossa. */}
        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label={`${label}, vieritä sivuttain`}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-xl [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((p, i) => (
            <li
              key={p.src}
              aria-label={`Kuva ${i + 1}/${photos.length}`}
              // relative: Image fill asemoituu kortin sisään
              className="relative h-96 w-full shrink-0 snap-start snap-always sm:h-[520px]"
            >
              <Image
                src={p.src}
                srcSet={p.srcSet}
                alt={p.alt}
                fill
                // Kaikki lazy: osio on sivun alaosassa, ja selain hakee seuraavat kuvat vasta lähellä näkyvää
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 448px, 100vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === photos.length - 1}
          aria-label="Seuraava kuva"
          className={`${arrow} right-3`}
        >
          <Chevron direction="right" />
        </button>
      </div>

      {/* Pisteet: näyttävät kohdan ja vievät suoraan kuvaan. Klikkausalue 44 px, näkyvä piste pienempi. */}
      <div className="mt-2 flex justify-center">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Näytä kuva ${i + 1}/${photos.length}`}
            aria-current={i === index ? "true" : undefined}
            className="group inline-flex size-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-accent"
          >
            <span
              aria-hidden="true"
              className={`block rounded-full transition-all ${i === index ? "h-2.5 w-6 bg-accent" : "size-2.5 bg-ink/25 group-hover:bg-ink/45"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
