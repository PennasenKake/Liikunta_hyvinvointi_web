// pricing.ts: hinnasto ryhmittäin (Amandan hinnat 11.12.2026), samassa järjestyksessä kuin päävalikko.
// Data on erillään komponentista (Pricing.tsx): kun hinta muuttuu, muutos tehdään vain tänne.
//
// TODO(Amanda): hakasulkeissa olevat kohdat ovat avoimia (Claude Docs: "korjattu tekstiehdotus"):
// vesijumpan kesto. Muiden ryhmätuntien kertahinnat puuttuvat vielä.

export type PriceItem = {
  name: string;     // Palvelun nimi
  detail?: string;  // Tarkenne: kesto, sisältö, paikka tai ehdot
  price: string;    // Merkkijono eikä numero, jotta muodot kuten "64 €" ja "Pyydä tarjous" ovat mahdollisia
  from?: boolean;   // true = "alk." hinnan edessä
  unit?: string;    // Yksikkö hinnan alla, esim. "/ hlö" tai "/ 10 hlö"
  was?: string;     // Normaalihinta tarjoushinnan rinnalla, esim. "60 €"
};

export type PriceGroup = {
  title: string;
  note?: string;    // Ryhmän yhteinen tieto (näytetään otsikon alla)
  items: PriceItem[];
};

export const priceGroups: PriceGroup[] = [
  {
    title: "Ryhmäliikunta",
    note: "Yksittäisten ryhmäliikuntatuntien hinta voi vaihdella keston ja sijainnin mukaan.",
    items: [
      { name: "Vesijumppa", detail: "Tahko Spa, Keitaankatu 1 · [kesto] · väh. 4 hlö, kylpylämaksu erikseen", price: "15 €", unit: "/ hlö" },
      { name: "5 kerran kortti, 45 min tunnit", detail: "Tahko Spa · voimassa 9 kk ostopäivästä", price: "52 €", was: "60 €" },
      { name: "5 kerran kortti, 75 min tunnit", detail: "Tahko Spa · voimassa 9 kk ostopäivästä", price: "64 €", was: "75 €" },
      {
        name: "Tilattu ryhmätunti",
        detail: "Oma tunti ryhmällesi · lisähenkilöt 10 € / hlö · esim. tilavuokra voi nostaa hintaa",
        price: "160 €",
        from: true,
        unit: "/ 10 hlö",
      },
    ],
  },
  {
    title: "Hyvinvointi",
    items: [
      { name: "Äänimaljahoito", detail: "Yksilö · 45 min", price: "65 €" },
      { name: "Äänimaljahoito", detail: "Parihoito · 45 min", price: "110 €" },
      { name: "Kristallimaljahoito", detail: "Yksilö · 45 min", price: "85 €" },
      { name: "Kristallimaljahoito", detail: "Parihoito · 45 min", price: "130 €" },
    ],
  },
  {
    title: "Valmennus",
    note: "Personal training: tarpeidesi ja toiveidesi mukaan suunniteltu liikuntaohjelma. Ohjaus salilla, ulkona tai kotona – missä vain!",
    items: [
      { name: "Personal training, paketti 1", detail: "Alkukartoitus ja treenin läpikäynti yhdessä (1 × 60 min)", price: "99 €" },
      {
        name: "Personal training, paketti 2",
        detail: "Alkukartoitus, 2–3-jakoinen liikuntaohjelma, viikko-ohjelma ja treenien läpikäynti yhdessä (1 × 60 min)",
        price: "159 €",
      },
      {
        name: "Personal training, paketti 3",
        detail: "Alkukartoitus, 2–3-jakoinen liikuntaohjelma, viikko-ohjelma ja treenien läpikäynti yhdessä (2 × 60 min)",
        price: "199 €",
      },
      { name: "InBody-mittaus", detail: "Kehonkoostumusmittaus", price: "30 €" },
      { name: "Hyvinvointiluento", detail: "Työpaikoille, yhdistyksille ja tapahtumiin", price: "200 €", from: true },
      {
        name: "Hyvinvointiluento + liikuntaohjaus",
        detail: "Esim. rentoutusharjoitus, taukojumppa tai äänimaljarentoutus",
        price: "250 €",
        from: true,
      },
    ],
  },
  {
    title: "Yrityksille ja ryhmille",
    items: [
      { name: "Kokouspäivän Reset", detail: "45 min · taukoliikunta ja rentoutus · lisähenkilöt 10 € / hlö", price: "160 €", unit: "/ 10 hlö" },
      { name: "Tahkon Aistipolku", detail: "70–90 min · ulkona Tahkon maisemissa, säävaraus · lisähenkilöt 10 € / hlö", price: "210 €", unit: "/ 10 hlö" },
      { name: "Työhyvinvointistartti", detail: "1,5 h · luento, taukojumppa ja rentoutus", price: "320 €", from: true },
      { name: "Skumppajooga", detail: "Polttarit, tyhy-päivät ja illanvietot", price: "Kysy tarjous" },
    ],
  },
  {
    title: "Lahjakortti",
    items: [{ name: "Lahjakortti", detail: "Kysy lahjakorttia sähköpostilla", price: "10 €", from: true }],
  },
];

// Kaikki rivit yhtenä listana (hakukoneiden rakennetieto, lib/seo.ts)
export const prices: PriceItem[] = priceGroups.flatMap((g) => g.items);

// Hinta numerona hakukoneiden rakennetietoa varten (lib/seo.ts): "25 €" → 25, "alk. 25,50 €" → 25.5.
// Paikkamerkki tai teksti ilman lukua ("[HINTA] €", "Kysy") → null, jolloin hintaa ei ilmoiteta.
export function priceValue(price: string): number | null {
  const m = price.match(/(\d+(?:[.,]\d{1,2})?)\s*€/);
  return m ? Number(m[1].replace(",", ".")) : null;
}

// Hinnaston alla näytettävä huomautus
export const pricingNote = "Kysy myös yritys- ja ryhmätarjousta.";
