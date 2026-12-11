// ryhmille.tsx: Ryhmille-sivu (/ryhmille/) yrityksille, yhdistyksille ja porukoille.
// Ensimmäinen versio: yläosa johdantoineen ja tarjouspyyntö. Paketit (Kokouspäivän Reset,
// Tahkon Aistipolku, Työhyvinvointistartti, Skumppajooga) lisätään, kun Amanda on hyväksynyt
// tekstit ja hinnat (Claude Docs: "Tahkon Amanda: korjattu tekstiehdotus").
//
// Ilme samaa perhettä kuin palvelusivut (pages/palvelusivu.tsx): murupolku, kursiivi yläotsikko,
// iso otsikko, kuva lootusmandalan päällä ja vuoristosiluetti osion vaihtuessa.

import ButtonLink from "@/components/ui/ButtonLink";
import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import LotusMandala from "@/components/ui/LotusMandala";
import TahkoLine from "@/components/ui/TahkoLine";
import { quoteHref } from "@/lib/contact";
import { photos } from "@/lib/photos";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo";
import { site } from "@/lib/site";

const photo = photos.amandaKentta;

export default function GroupsPage() {
  return (
    <main id="sisalto" tabIndex={-1} className="outline-none">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd("Ryhmille", "/ryhmille/")) }} />

      <section aria-labelledby="sivu-otsikko" className="relative isolate overflow-hidden bg-linear-to-b from-lilac-soft to-sky px-6 pb-12 pt-10 lg:pb-16 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <nav aria-label="Murupolku" className="text-[15px] text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    Etusivu
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li aria-current="page" className="font-medium text-ink">
                  Ryhmille
                </li>
              </ol>
            </nav>
            <p className="mt-4 font-serif text-2xl italic text-accent">Ryhmille</p>
            <h1 id="sivu-otsikko" className="mt-1 font-serif text-[clamp(2.6rem,6vw,4.2rem)] font-bold leading-[1.02]">
              Yrityksille ja ryhmille
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft lg:text-xl">
              Tahkon Amanda tarjoaa monipuolisia kokonaisuuksia yhdistyksille ja yrityksille. Laita viestiä, niin
              räätälöidään juuri teidän tarpeisiinne sopiva paketti.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <ButtonLink href={quoteHref}>Pyydä tarjous</ButtonLink>
              <ButtonLink href="/#hinnasto" variant="secondary">
                Hinnasto
              </ButtonLink>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-muted">
              <li className="flex items-center gap-2">
                <Check />
                Tyhy-päivät, kokoukset ja juhlat
              </li>
              <li className="flex items-center gap-2">
                <Check />
                {site.areas.join(" · ")}
              </li>
            </ul>
          </div>

          <div className="relative isolate mx-auto w-full max-w-[420px]">
            <LotusMandala className="-left-[48%] -top-[30%] w-[196%] opacity-75" />
            <div className="overflow-hidden rounded-[2.5rem] bg-white/60 shadow-[0_24px_50px_-24px_rgba(34,29,74,0.55)] ring-8 ring-white/70">
              <Image
                src={photo.src}
                srcSet={photo.srcSet}
                sizes="(min-width: 1024px) 420px, 90vw"
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                priority
                className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </section>
      <TahkoLine id="ryhmille-sivu" from="sky" to="surface" shape="harju" />
      <div className="bg-surface pb-16" />
    </main>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 text-accent">
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}
