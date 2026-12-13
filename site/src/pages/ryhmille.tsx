// ryhmille.tsx: Ryhmille-sivu (/ryhmille/) yrityksille, yhdistyksille ja porukoille.
// 1. Yläosa johdantoineen ja tarjouspyyntö. 2. Paketit kortteina (lib/groups.ts): Kokouspäivän Reset,
// Tahkon Aistipolku ja Työhyvinvointistartti. Jokaisella kortilla on oma tarjouspyyntö, jonka
// aiheessa on paketin nimi. Skumppajooga on Hyvinvointi-sivulla, ja siihen on linkki pakettien alla.
//
// Ilme samaa perhettä kuin palvelusivut (pages/palvelusivu.tsx): murupolku, kursiivi yläotsikko,
// iso otsikko, kuva lootusmandalan päällä ja vuoristosiluetti osion vaihtuessa.

import ButtonLink from "@/components/ui/ButtonLink";
import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import LotusMandala from "@/components/ui/LotusMandala";
import TahkoLine from "@/components/ui/TahkoLine";
import ServiceIcon from "@/components/ui/ServiceIcon";
import { mailtoHref, quoteHref } from "@/lib/contact";
import { groupPackages, groupsIntro, type GroupPackage } from "@/lib/groups";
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
              {groupsIntro}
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

      {/* 2. PAKETIT: kaksi saraketta työpöydällä, muuten allekkain */}
      <div className="relative isolate overflow-hidden bg-surface px-6 pb-20 pt-10 lg:pb-24">
        <LotusMandala className="-right-28 top-24 hidden w-[440px] opacity-25 lg:block xl:-right-[200px] xl:w-[520px]" />
        <section aria-labelledby="paketit" className="mx-auto max-w-6xl">
          <h2 id="paketit" className="font-serif text-[clamp(2rem,4.4vw,2.75rem)] font-semibold leading-tight">
            Paketit
          </h2>
          <ul className="mt-8 grid gap-6 lg:grid-cols-2">
            {groupPackages.map((g) => (
              <PackageCard key={g.id} g={g} />
            ))}
          </ul>
          {/* Skumppajooga on kehonhuoltoa (Hyvinvointi), mutta tilataan usein porukalle */}
          <p className="mt-8 text-[17px] text-ink-soft">
            Ohjelmaa polttareihin tai illanviettoon?{" "}
            <Link href="/hyvinvointi/#skumppajooga" className="font-semibold text-accent underline-offset-4 hover:underline">
              Katso Skumppajooga
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

// Tarjouspyyntö paketin nimellä: Amanda näkee heti, mistä on kyse
function packageHref(g: GroupPackage) {
  return mailtoHref(
    `Tarjouspyyntö: ${g.title}`,
    `Hei Amanda,\n\nkiinnostaisi ${g.title}.\n\nYritys tai ryhmä:\nOsallistujia noin:\nToivottu ajankohta ja paikka:\nLisätietoja:\n\nNimi:\nPuhelin:\n`,
  );
}

function PackageCard({ g }: { g: GroupPackage }) {
  return (
    // scroll-mt: ankkurilinkki (/ryhmille/#tahkon-aistipolku) jättää tilaa yläpalkille; target korostaa kortin
    <li
      id={g.id}
      data-reveal
      className="flex scroll-mt-28 flex-col rounded-3xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(34,29,74,0.05)] transition target:border-accent target:ring-4 target:ring-lilac lg:p-8"
    >
      <div className="flex items-start gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-lilac to-sky text-accent">
          <ServiceIcon name={g.icon} className="size-7" />
        </span>
        <div className="min-w-0">
          <h3 className="font-serif text-[30px] font-semibold leading-tight">{g.title}</h3>
          {(g.subtitle || g.duration) && (
            <p className="mt-1 text-[15px] text-muted">
              {g.subtitle}
              {g.subtitle && g.duration && " · "}
              {g.duration && <span className="font-semibold text-ink">{g.duration}</span>}
            </p>
          )}
        </div>
      </div>
      <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{g.intro}</p>
      {g.contents && (
        <>
          <h4 className="mt-5 text-[15px] font-semibold uppercase tracking-[0.12em] text-accent">Sisältö</h4>
          <ul className="mt-2 flex flex-col gap-2">
            {g.contents.map((c) => (
              <li key={c} className="flex gap-2.5 text-[16px] leading-relaxed text-ink-soft">
                <span className="mt-1.5 shrink-0">
                  <Check />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </>
      )}
      {g.note && <p className="mt-4 text-[15px] italic text-muted">{g.note}</p>}

      {/* Alarivi: hinta ja tarjouspyyntö. Ilman hintaa pelkkä "Kysy tarjous". */}
      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
          {g.price ? (
            <p className="text-[15px] text-muted">
              Hinta: <span className="text-[17px] font-semibold text-accent">{g.price}</span>
            </p>
          ) : (
            <p className="text-[15px] text-muted">Hinta tarjouksen mukaan</p>
          )}
          <a href={packageHref(g)} className="inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline">
            {g.price ? "Pyydä tarjous" : "Kysy tarjous"} <span aria-hidden="true" className="ml-1">→</span>
            <span className="sr-only">: {g.title}</span>
          </a>
        </div>
      </div>
    </li>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 text-accent">
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}
