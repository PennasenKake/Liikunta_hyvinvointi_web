// photos.ts: sivuston valokuvat yhdessä paikassa.
// Kuvat ovat kansiossa site/public/kuvat/. Alkuperäiset (täysikokoiset) ovat
// kansiossa materiaalit/kuvat/, joka ei ole versionhallinnassa.
//
// withBase(): alipolku GitHub Pagesia varten (lib/paths.ts).
//
// Jokaisella kuvalla on alt-teksti, joka kertoo ruudunlukijan käyttäjälle,
// mitä kuvassa on. Hyvä alt-teksti kuvaa sisällön, ei sanaa "kuva".
//
// KUVAPANKKIKUVAT: sivusto ei saa näyttää kuvapankista tai tekoälyllä tehdyltä.
// Testivaiheessa paikkamerkkinä saa käyttää kuvapankkikuvaa, mutta silloin kuvalle
// merkitään stock-tieto (lähde ja lisenssi). Tuotantobuild (scripts/prerender.mjs)
// pysähtyy virheeseen, jos sivulla on yksikin stock-merkitty kuva. Testiversio
// (npm run build:pages, noindex) sallii ne.

import { withBase } from "./paths";

export type Photo = {
  src: string;
  alt: string;
  width: number;  // Alkuperäiset mitat: Image-komponentti varaa tilan valmiiksi,
  height: number; // jolloin sivu ei "hypi" kuvan latautuessa (CLS)
  // Vain kuvapankin paikkamerkeille: mistä kuva on ja millä lisenssillä (esim. "Pexels, Pexels License").
  // Korvataan Amandan omalla kuvalla ennen tuotantojulkaisua.
  stock?: { source: string; url: string };
  srcSet?: string; // Kevyet WebP-versiot eri leveyksille (scripts/optimize-images.mjs)
};

// Sama leveyssääntö kuin scripts/optimize-images.mjs:ssä: vakioleveydet, jotka ovat
// alkuperäistä kapeampia, sekä alkuperäinen leveys.
const WIDTHS = [400, 800, 1200, 1600];
export function widthsFor(original: number) {
  return [...WIDTHS.filter((w) => w < original), original];
}

// Kuvan tiedot yhdellä rivillä: polku, srcset ja mitat.
// file = tiedostonimi kansiossa public/kuvat/ (esim. "joogasali.jpg").
function photo(file: string, alt: string, width: number, height: number, extra: Partial<Photo> = {}): Photo {
  const name = file.replace(/\.[^.]+$/, "");
  const srcSet = widthsFor(width)
    .map((w) => `${withBase(`/kuvat/opt/${name}-${w}.webp`)} ${w}w`)
    .join(", ");
  return { src: withBase(`/kuvat/${file}`), alt, width, height, srcSet, ...extra };
}

export const photos = {
  vesijumppa: photo("vesijumppa-allas.jpg", "Vesijumppapainot altaan reunalla", 1440, 1440),
  joogasali: photo("joogasali.jpg", "Joogamatot ja -blokit valmiina salissa, ikkunasta näkyy mäntymetsä", 1200, 1600),
  ulkotreeni: photo("ulkotreeni-kentta.jpg", "Joogamatto, sekuntikello ja vesipullo ulkotreenissä tekonurmella", 1200, 1600),
  sekuntikello: photo("sekuntikello-kentta.jpg", "Sekuntikello kädessä urheilukentällä järven rannalla", 1286, 1286),
  inbody: photo("inbody-mittaus.jpg", "InBody-kehonkoostumusmittari ja tulostettu mittausraportti", 480, 480),
  joogablokit: photo("joogablokit.jpg", "Vaaleanpunaisia ja mintunvihreitä joogablokkeja", 480, 480),
  aanimaljat: photo("aanimaljat.jpg", "Kolme äänimaljaa lampaantaljalla lootuskynttilöiden ja valojen keskellä", 1200, 1600),
  kahvakuulat: photo("kahvakuulat.jpg", "Kahvakuulat telineessä kuntosalilla", 291, 439),
  aanimaljatJarvi: photo("aanimaljat-jarvi.jpg", "Äänimalja kädessä terassilla järvimaiseman edessä", 480, 600),
  // Amandan kuvat 28.11.2026 (pienennetty, EXIF-tiedot kuten sijainti poistettu)
  allasPainot: photo("allas-painot.jpg", "Sinikeltaisia vesijumppapainoja korissa altaan reunalla", 1600, 1200),
  vesijumppaPainot: photo("vesijumppa-painot.jpg", "Vesijumppapainot rivissä uimahallin altaan reunalla", 1200, 1600),
  uimahalli: photo("uimahalli.jpg", "Uimahallin kirkkaansininen allas ennen vesijumppaa", 480, 640),
  uimahalliKelluke: photo("uimahalli-kelluke.jpg", "Violetti kukkakelluke kädessä altaan reunalla", 480, 640),
  inbodyRaportti: photo("inbody-raportti.jpg", "InBody-mittalaite ja tulostin, josta tulee mittausraportti", 480, 640),
  saliJoogamatot: photo("sali-joogamatot.jpg", "Oranssit joogamatot salissa, seinällä talvinen tunturimaisema", 480, 640),
  aanimaljatMatto: photo("aanimaljat-matto.jpg", "Äänimaljoja ja lootuskynttilöitä taljalla peilisalin lattialla", 1200, 1600),
  aanimaljatPeilisali: photo("aanimaljat-peilisali.jpg", "Äänimaljat taljalla valoisassa salissa, taustalla peilit ja kynttilät", 480, 640),
  aanimaljatMaisemaseina: photo("aanimaljat-maisemaseina.jpg", "Äänimaljat ja kynttilät taljalla, taustalla tunturimaisema seinällä", 480, 640),
  // Amandan omat kuvat 11.12.2026 (Minusta-osion karuselli; pienennetty, metatiedot poistettu)
  amandaRinne: photo("amanda-rinne.jpg", "Amanda Tahkon rinteen näköalatasanteella, taustalla järvimaisema", 1080, 1266),
  amandaTalvi: photo("amanda-talvi.jpg", "Amanda hymyilee talvella pipo päässä ja huivi kaulassa", 1080, 1401),
  amandaRanta: photo("amanda-ranta.jpg", "Amanda hiekkarannalla järven äärellä kesällä", 1200, 1600),
  amandaKentta: photo("amanda-kentta.jpg", "Amanda tekonurmikentällä joogamatto ja vesipullo kädessä", 480, 640),
  amandaSali: photo("amanda-sali.jpg", "Amanda salissa joogamatto kainalossa", 480, 640),
  kynttilatSali: photo("kynttilat-sali.jpg", "Kynttilät ja kuusenoksat rauhoittumishetkeä varten salissa", 1200, 1600),
} satisfies Record<string, Photo>; // satisfies: tarkistaa tyypin, mutta säilyttää avainten nimet automaattitäydennystä varten

// Kuvapankin paikkamerkit (stock-merkityt). Tuotantobuild tarkistaa, että lista on tyhjä.
export const stockPhotos: Photo[] = Object.values(photos as Record<string, Photo>).filter((p) => p.stock);
