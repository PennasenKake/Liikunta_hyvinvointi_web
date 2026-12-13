// Hero.tsx: etusivun yläosa ("Liikettä ja lepoa Pohjois-Savossa").
// Teksti vasemmalla, tausta koko leveydeltä: taustavideo (site.heroVideo), tai jos sitä ei ole,
// Amandan omat kuvat vaihtuvat ristiinhäivytyksellä (HeroSlides.tsx, index.css: .hero-kb).
// Kuvia ei peitetä hunnulla: vain tekstin puoli häivytetään, jotta kuvat näkyvät aitoina
// eivätkä näytä kuvapankkikuvilta.
// (Aiemmat vaihtoehtoiset versiot A–C poistettiin 11/2026, kun Amanda valitsi tämän. Ne löytyvät
// git-historiasta.)
//
// Mobiilissa kuva on kaistana ylhäällä ja teksti sen alla (teksti ei koskaan ole kuvan päällä).
//
// Saavutettavuus:
// - Pysäytyspainike (WCAG 2.2.2): yli 5 s jatkuvan liikkeen voi pysäyttää.
// - prefers-reduced-motion: liike pois automaattisesti (kuvat: index.css, video: pysäytetään alla).
// - Kuvat ja video ovat koristeita (alt=""), koska sama asia kerrotaan tekstissä.

import { useEffect, useRef, useState } from "react";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";
import { withBase } from "@/lib/paths";
import HeroSlides from "./HeroSlides";
import NextClass from "./NextClass";
import { contactHref } from "@/lib/contact";

// Luottamusrivi: koulutus, kokemus ja alueet (Amandan tekstit 11.12.2026)
const trust = ["Liikuntaneuvoja ja personal trainer", "10 vuotta ohjaajana", site.areas.join(" · ")];

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-accent">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Hero() {
  // paused = onko taustan liike pysäytetty. Alkutila false: sama palvelimella ja selaimessa.
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const video = site.heroVideo;

  // Video seuraa pysäytyspainiketta. Vähennetty liike: video pysäytetään heti alussa,
  // jolloin näkyy vain pysäytyskuva (poster).
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) el.pause();
    else el.play().catch(() => {}); // Selain voi estää automaattisen toiston: kuva näkyy silti
  }, [paused]);

  return (
    <section
      id="top"
      aria-labelledby="hero-otsikko"
      className={`relative flex flex-col overflow-hidden bg-surface lg:min-h-[calc(100svh-6.5rem)] lg:justify-center short:min-h-0 ${paused ? "hero-paused" : ""}`}
    >
      {/* Tausta. Mobiilissa kaista ylhäällä (h-72). Työpöydällä kuva on oikealla omassa paneelissaan,
          jonka muoto on lähellä pystykuvaa (3:4): kuva näkyy lähes kokonaan eikä sitä suurenneta turhaan.
          Paneeli alkaa tekstin oikealta puolelta (lg 58 %, xl 52 %), ja häivytys sulauttaa reunan taustaan. */}
      <div aria-hidden="true" className="relative h-72 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:left-[58%] lg:right-0 lg:h-auto xl:left-[52%] short:hidden">
        {video ? (
          // muted + playsInline: ehto automaattiselle toistolle puhelimissa. preload="metadata":
          // videota ei ladata kokonaan ennen kuin sitä toistetaan.
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            poster={withBase(video.poster)}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src={withBase(video.webm)} type="video/webm" />
            <source src={withBase(video.mp4)} type="video/mp4" />
          </video>
        ) : (
          <HeroSlides
            slides={[
              // Järjestys Amandan toiveen mukaan (13.12.2026): äänimaljat Tahko-seinän edessä, uimahalli,
              // ulkotreeni välissä, vesijumppa ja sali. Kaikki ovat pystykuvia (3:4). Rajauskohta
              // vaikuttaa lähinnä mobiilin vaakakaistaan; työpöydän paneelissa kuva näkyy lähes kokonaan.
              // HUOM: kaksi ensimmäistä ovat 480 px leveitä. Korvaa isommilla alkuperäisillä samalla nimellä.
              { photo: photos.aanimaljatMaisemaseina, position: "object-[50%_58%]" },
              { photo: photos.uimahalli, position: "object-[50%_55%]" },
              { photo: photos.ulkotreeni, position: "object-[50%_45%]" },
              { photo: photos.vesijumppaPainot, position: "object-[50%_62%]" },
              { photo: photos.joogasali, position: "object-[50%_65%]" },
            ]}
          />
        )}
        {/* Häivytys: mobiilissa kuvan alareuna sulautuu taustaan, työpöydällä kuvan vasen reuna
            sulautuu tekstin taustaan tasaisesti ja oikea puoli näyttää kuvan sellaisenaan. */}
        <div className="absolute inset-0 bg-linear-to-b from-transparent from-55% to-surface lg:bg-[linear-gradient(90deg,rgba(251,250,254,1)_0%,rgba(251,250,254,0.6)_12%,rgba(251,250,254,0)_30%)]" />
      </div>

      {/* Sisältö. pb-24: pikalinkkikortit nousevat osion alareunan päälle (QuickLinks -mt-16). */}
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:py-20 lg:pb-24 short:py-6 short:pb-20">
        <div className="-mt-8 max-w-xl lg:mt-0 short:mt-0">
          <p className="mb-2 font-serif text-[22px] italic text-accent">Hei, olen Amanda</p>
          <h1 id="hero-otsikko" className="mb-4 font-serif text-[clamp(2.5rem,5.5vw,4rem)] font-bold leading-[1.02] short:text-4xl">
            {/* nowrap: yhdysmerkki ei saa katkaista nimeä kahdelle riville */}
            Liikettä ja lepoa <span className="whitespace-nowrap">Pohjois-Savossa</span>
          </h1>
          <p className="mb-7 max-w-[46ch] text-lg leading-relaxed text-ink-soft sm:text-xl short:mb-4 short:text-base">
            Vesijumppaa, joogaa, pilatesta ja äänimaljarentoutuksia Tahkolla, Kuopiossa, Rautavaaralla ja Siilinjärvellä.
          </p>

          {/* Kaksi eri tehtävää: tunnit (pää) ja yhteydenotto sähköpostilla */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row short:mb-4">
            <a
              href={withBase("/#kalenteri")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-[17px] font-semibold text-white shadow-[0_10px_24px_rgba(78,49,146,0.25)] transition hover:opacity-90"
            >
              Katso tulevat tunnit <span aria-hidden="true">→</span>
            </a>
            {/* Yhteydenotto sähköpostilla: Amanda ei ehdi vastata puheluihin ohjausten aikana */}
            <a
              href={contactHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-white px-7 text-[17px] font-semibold text-accent transition hover:bg-lilac-soft"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Ota yhteyttä
            </a>
          </div>

          <NextClass />

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-soft short:hidden">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pysäytyspainike: aria-pressed kertoo ruudunlukijalle tilan.
          Oikeassa yläkulmassa, koska alareunan päälle nousevat pikalinkkikortit peittäisivät sen. */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Käynnistä taustan liike" : "Pysäytä taustan liike"}
        className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-border bg-white/90 text-accent transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:hidden short:hidden"
      >
        {paused ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
        )}
      </button>
    </section>
  );
}
