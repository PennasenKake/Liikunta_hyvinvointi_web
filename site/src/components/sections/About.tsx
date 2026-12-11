// About.tsx: Minusta-osio.
// Sisältö tulee tiedostosta lib/about.ts: esittely, allekirjoitus, koulutukset ja kuvat.
// Kuvat näytetään karusellina (AboutPhotos.tsx).

import LotusMandala from "@/components/ui/LotusMandala";
import SectionHeading from "@/components/ui/SectionHeading";
import AboutPhotos from "./AboutPhotos";
import { about } from "@/lib/about";

export default function About() {
  return (
    // relative isolate overflow-hidden: lootusmandala osion taakse, leikkautuu reunoihin
    <section id="minusta" className="relative isolate overflow-hidden bg-lilac-soft px-6 py-24">
      {/* Lootusmandala vasemmassa alakulmassa puoliksi reunan yli (puhelimessa pieni yläkulmassa) */}
      <LotusMandala className="-right-20 -top-14 w-48 opacity-35 lg:-left-[240px] lg:bottom-0 lg:right-auto lg:top-auto lg:w-[480px] lg:opacity-40" />
      {/* Ruudukko: puhelimessa ja tabletilla otsikko → kuva → teksti allekkain (otsikko kertoo heti,
          kenen kuva on). Työpöydällä (lg) otsikko ja teksti vasemmalla, kuva oikealla koko korkeudelta. */}
      <div className="mx-auto grid max-w-5xl items-center gap-x-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <SectionHeading eyebrow="Minusta" title={about.heading} />
        </div>

        {/* Kuvakaruselli (AboutPhotos): sama kehys kuin yksittäiskuvalla, h-96 → sm:h-[520px].
            Tabletilla max-w-md estää koko leveyden jättikuvan. Työpöydällä kuva pysyy näkyvissä (sticky),
            kun kävijä lukee pitkää esittelyä. */}
        <div data-reveal className="mx-auto mb-10 w-full min-w-0 max-w-md lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mb-0 lg:max-w-none lg:self-start">
          <AboutPhotos photos={about.photos} label="Kuvia Amandasta" />
        </div>

        <div data-reveal className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">
          <div className="-mt-4 flex flex-col gap-5 max-lg:mt-0">
            {about.paragraphs.map((text) => (
              <p key={text} className="text-lg leading-relaxed text-ink-soft">{text}</p>
            ))}
            <p className="font-serif text-2xl italic leading-snug text-ink">{about.closing}</p>
            {/* Allekirjoitus käsialafontilla (Caveat, oma tiedosto main.tsx:ssä) */}
            <p className="-mt-2 font-hand text-[42px] font-semibold leading-none text-accent">– {about.signature}</p>
          </div>

          <h3 id="koulutukset" className="mt-9 font-serif text-2xl font-semibold">Koulutukset</h3>

          {/* Koulutukset "tageina" otsikon alla */}
          <ul aria-labelledby="koulutukset" className="mt-4 flex flex-wrap gap-2">
            {about.certifications.map((c) => (
              <li key={c} className="rounded-md bg-white px-3.5 py-2 text-[15px] font-medium">{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
