// groups.ts: Ryhmille-sivun paketit yrityksille, yhdistyksille ja porukoille.
// Tekstit: Amandan materiaali 11.12.2026 (vain kirjoitusvirheet korjattu).
// Sama data näkyy Ryhmille-sivulla (pages/ryhmille.tsx), yläpalkin Ryhmille-alavalikossa ja
// etusivun Ryhmille-kortissa. Hinnat toistuvat hinnastossa (lib/pricing.ts): muuta molempia.

import type { ServiceIconName } from "./services";

export type GroupPackage = {
  id: string;             // Ankkuri: /ryhmille/#<id>
  title: string;
  subtitle?: string;      // Alaotsikko ajatusviivan jälkeen
  duration?: string;
  icon: ServiceIconName;
  intro: string;
  contents?: string[];    // Sisältö osina (kesto + kuvaus)
  note?: string;          // Esim. säävaraus
  price?: string;         // Puuttuu = "Kysy tarjous"
};

export const groupsIntro =
  "Tahkon Amanda tarjoaa monipuolisesti erilaisia kokonaisuuksia yhdistyksille ja yrityksille. Valitse alla olevista tai laita viestiä, niin räätälöidään juuri sinun tarpeisiisi sopiva paketti.";

export const groupPackages: GroupPackage[] = [
  {
    id: "kokouspaivan-reset",
    title: "Kokouspäivän Reset",
    subtitle: "Avaa jumit ja kirkasta ajatukset",
    duration: "45 min",
    icon: "pause",
    intro: "Matalan kynnyksen tauko-ohjelma, joka pelastaa pitkän kokouspäivän. Ei vaadi treenivaatteiden vaihtoa.",
    contents: [
      "25 min avaava taukoliikunta (niska- ja hartiaseutu sekä rinta- ja selkärangan alue)",
      "20 min rentoutusharjoitus tai äänimaljarentoutus",
    ],
    note: "Tuokio räätälöidään aina ryhmän toiveiden mukaan.",
    price: "160 € / 10 hlö, lisähenkilöt 10 € / hlö",
  },
  {
    id: "tahkon-aistipolku",
    title: "Tahkon Aistipolku",
    subtitle: "Hyvinvointia työyhteisölle",
    duration: "70–90 min",
    icon: "trail",
    intro:
      "Raikas ja maadoittava ulkoilmaelämys Tahkon maisemissa. Sopii rauhaa etsiville matkailijoille, tiimipäiviin tai kaveriporukoille, jotka haluavat kokea Tahkon rinteet tai metsäpolut uudella tavalla.",
    contents: [
      "20–30 min kävely kauniissa maisemissa rauhalliseen tahtiin",
      "20 min pystyasennossa ohjattu kehonhuoltotuokio, jossa keskitytään avaamaan ylävartalon jumeja ja saamaan liikettä turvallisesti selkärangalle",
      "10–20 min ohjattu hengitys-, rentoutus- tai aistiharjoitus (voi olla myös äänimaljarentoutus), joka laskee stressitasoja ja auttaa pysähtymään hetkeen",
    ],
    note: "Huom! Säävaraus.",
    price: "210 € / 10 hlö, lisähenkilöt 10 € / hlö",
  },
  {
    id: "tyohyvinvointistartti",
    title: "Työhyvinvointistartti",
    subtitle: "Luento, liike, palautuminen",
    duration: "1,5 h",
    icon: "briefcase",
    intro: "Kokonaisvaltainen hyvinvointipäivä, joka antaa ryhmälle konkreettista tietoa ja helppoja työkaluja arjessa jaksamiseen.",
    contents: [
      "45 min käytännönläheinen luento. Voidaan ottaa mukaan paritehtäviä, keskustelua yms. Aiheita mm. työergonomia, liikunta, ravitsemus, lepo, stressinhallinta.",
      "25 min ohjattu taukojumppa. Sisältää kehonhuolto- ja ergonomiavinkkejä, joita voi hyödyntää myös työpäivän lomassa.",
      "Lopuksi 20 min rentoutumista eli hengitysharjoituksia, pariharjoituksia, rentoutumisharjoitus tai äänimaljarentoutus ryhmän toiveiden mukaan.",
    ],
    price: "alkaen 320 €",
  },
  {
    id: "skumppajooga",
    title: "Skumppajooga",
    icon: "glass",
    intro:
      "Skumppajooga yhdistää rennon liikunnan ja kuplivan juhlatunnelman. Tunnilla tehdään helppoja, lempeitä joogaliikkeitä samalla, kun nautitaan lasillinen raikasta kuohuvaa. Laji ei vaadi lainkaan aiempaa joogataustaa, sillä tärkeintä on hauskanpito, yhdessäolo ja nauru. Skumppajooga on todella suosittu ohjelmanumero polttareihin, tyhy-päiviin ja ystäväporukoiden illanviettoihin, tuoden ripauksen arjen luksusta, rentoutta ja iloa perinteiseen kehonhuoltoon.",
  },
];
