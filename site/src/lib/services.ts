// services.ts: Tahkon Amandan palvelut kolmessa osassa: Liikunta, Hyvinvointi ja Valmennus.
// Data on erillään komponenteista: kun palvelu lisätään tai teksti muuttuu,
// muutos tehdään vain tänne. Myöhemmin data voi tulla CMS:stä.
//
// Jokaisella osalla on oma sivunsa (path, esim. /liikunta/), ja etusivun Palvelut-osio näyttää
// niistä kortit. Liikunnan tunnit on jaettu tasoihin (level): kevyemmät ja tehokkaammat.
// TODO(Amanda): tarkista tasojako ja tekstit (docs/sisalto.md).
//
// Tekstit: Amandan materiaali 11.12.2026 (vain kirjoitusvirheet korjattu). Vesijumpan, keppijumpan,
// tehotreenin ja personal trainingin tekstit ovat aiemmat. "Sopii:"-rivi näkyy vain, jos se on annettu.
// Kestoja, paikkakuntia ja tehotasoja ei tallenneta arvioina: ne lisätään vasta,
// kun Amanda on vahvistanut ne (esim. Google-kalenterin tapahtumista).

// Kuvakkeen nimi. Piirrokset ovat tiedostossa components/ui/ServiceIcon.tsx.
export type ServiceIconName =
  | "water" | "stick" | "bolt" | "circuit" | "dumbbell" | "core" | "music" | "person"
  | "bowl" | "crystal" | "lotus" | "stretch" | "chart" | "lecture"
  | "band" | "pilates" | "pause" | "trail" | "briefcase" | "glass";

export type Service = {
  title: string;
  description?: string;   // Kuvaus. Jos tunnilla on muunnelmia (variants), ne näytetään kuvauksen sijaan.
  variants?: { title: string; text: string }[]; // Esim. Tanssilliset tunnit: vauhdikas ja koreografiatunti
  icon: ServiceIconName;
  suitsFor?: string;      // "Sopii:"-rivi, kenelle tunti on tarkoitettu (vain jos Amandan tekstissä on)
  note?: string;          // Huomautus pienellä, esim. kenelle rentoutusta ei suositella
  // Ryhmätunnit näkyvät kalenterissa ("Katso tulevat tunnit"),
  // yksilöpalveluista sovitaan aika suoraan ("Varaa aika"),
  // tilauksesta tehtävistä (luennot) pyydetään tarjous ("Pyydä tarjous").
  booking: "ryhma" | "yksilo" | "tarjous";
  level?: ServiceLevel;   // Vain Liikunta: kevyempi vai tehokkaampi tunti
};

export type ServiceLevel = "kevyt" | "tehokas";

// Tasojen otsikot ja lyhyet kuvaukset (Liikunta-sivu, yläpalkin ja mobiilivalikon alavalikot)
export const levels: Record<ServiceLevel, { label: string; text: string }> = {
  kevyt: { label: "Kevyemmät", text: "Rauhallinen tahti, sopii aloittajalle ja palautumiseen." },
  tehokas: { label: "Tehokkaammat", text: "Sykettä ja lihaskuntoa, jokainen omalla tasollaan." },
};

export type ServiceCategory = {
  id: "liikunta" | "hyvinvointi" | "valmennus"; // Sallitut arvot rajattu: kirjoitusvirhe huomataan heti
  label: string;
  path: string;      // Oma sivu, esim. "/liikunta/" (routes.tsx)
  heading: string;   // Sivun h1, esim. "Personal training ja InBody-mittaus"
  card: string;      // Etusivun kortin lyhyt teksti
  cardLink: string;  // Etusivun kortin linkkiteksti
  intro: string;     // Sivun johdanto: miksi tämä on tärkeää
  services: Service[];
};

// Palvelun ankkuri-id otsikosta: "Äänimaljarentoutus" → "aanimaljarentoutus".
// Käytetään sekä Palvelut-osion listassa (id) että yläpalkin alavalikon linkeissä (/#id),
// joten molemmat pysyvät automaattisesti samoina.
export function serviceId(title: string): string {
  return title
    .toLowerCase()
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/å/g, "a")
    .replace(/[^a-z0-9]+/g, "-") // Välilyönnit ja muut merkit viivoiksi
    .replace(/^-|-$/g, "");      // Ei viivaa alkuun tai loppuun
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "liikunta",
    label: "Liikunta",
    path: "/liikunta/",
    heading: "Ryhmäliikunta",
    card: "Ryhmäliikuntaa kahdella tasolla: kevyemmät ja tehokkaammat tunnit.",
    cardLink: "Kaikki liikuntatunnit",
    intro:
      "Liikunta pitää kehon vahvana ja mielen virkeänä. Säännöllinen treeni parantaa unenlaatua, tukee jaksamista ja parantaa toimintakykyä. Ryhmässä liikkuminen on lisäksi hauskempaa.",
    services: [
      {
        title: "Vesijumppa",
        description: "Vedessä liikkuminen on nivelille ystävällistä, ja veden vastus tekee pienestäkin liikkeestä tehokkaan. Sopii kaikille kuntotasosta riippumatta.",
        icon: "water", booking: "ryhma", level: "kevyt",
        suitsFor: "Kaikille, erityisesti niveliä säästävää liikuntaa kaipaaville",
      },
      {
        title: "Keppijumppa",
        description: "Kepin avulla avataan hartioita ja rintarankaa. Rauhallinen tunti, jossa liikkuvuus ja ryhti paranevat.",
        icon: "stick", booking: "ryhma", level: "kevyt",
        suitsFor: "Aloittelijoille ja istumatyön vastapainoksi",
      },
      {
        title: "Kuminauhajumppa",
        description: "Kevyt vastuskuminauha tarjoaa tehokkaan ja nivelystävällisen treenin. Sen avulla muokkaat lihaksia, parannat ryhtiä ja treenaat turvallisesti. Vastus mukautuu saumattomasti omaan kuntotasoosi, joten laji sopii loistavasti niin aloittelijoille kuin kokeneille liikkujillekin.",
        icon: "band", booking: "ryhma", level: "kevyt",
      },
      {
        title: "HIIT",
        description: "Korkean intensiteetin intervalliharjoittelu koostuu lyhyistä, kovatehoisista työjaksoista ja lyhyistä palautusjaksoista. Tehokas ja nopea tunti, jonka jokainen voi suorittaa omalla tasollaan.",
        icon: "bolt", booking: "ryhma", level: "tehokas",
        suitsFor: "Sykettä kaipaaville, liikkeistä helpommat variaatiot olemassa",
      },
      {
        title: "Circuit",
        description: "Kiertoharjoittelutreeni, jossa kierretään erilaisia treenipisteitä. Pisteillä harjoitetaan monipuolisesti lihaskuntoa, nostetaan sykkeitä ja harjoitetaan mm. kehonhallintaa ja tasapainoa.",
        icon: "circuit", booking: "ryhma", level: "tehokas",
        suitsFor: "Vaihtelua treeniin kaipaaville, kaikille kuntotasoille",
      },
      {
        title: "Tehotreeni",
        description: "Koko kehon lihaskuntotunti, jossa tehdään perusliikkeet huolella ja nostetaan sykettä.",
        icon: "dumbbell", booking: "ryhma", level: "tehokas",
        suitsFor: "Lihaskuntoa ja perusliikkeiden hallintaa kaipaaville",
      },
      {
        title: "RVP",
        description: "Eli tutummin reisi-vatsa-pakara-tunti, jolla keskitytään vahvistamaan juuri näitä lihasryhmiä. Vahva keskivartalo sekä reidet ja pakarat parantavat kehonhallintaa, ryhtiä ja helpottavat arjessa jaksamista.",
        icon: "core", booking: "ryhma", level: "tehokas",
        suitsFor: "Lihaskuntoa ja perusliikkeiden hallintaa kaipaaville",
      },
      {
        title: "Tanssilliset tunnit",
        variants: [
          {
            title: "Vauhdikas tanssillinen tunti",
            text: "Tule nauttimaan liikunnan ilosta vauhdikkaalle tanssitunnille! Tunnilla hikoillaan mukaansatempaavien rytmien ja helppojen askelsarjojen tahdissa ilman monimutkaisia koreografioita. Täällä syke nousee ja hymy pysyy huulilla alusta loppuun. Aiempaa tanssitaustaa ei tarvita – tärkeintä on rento fiilis ja hyvä musiikki. Tule mukaan ja anna rytmin viedä!",
          },
          {
            title: "Koreografiatunti ryhmän toiveiden mukaan",
            text: "Haluatko oppia näyttävän tanssisarjan hyvässä porukassa? Tällä tunnilla rakennetaan ja hiotaan yhdessä yksi yhtenäinen koreografia ryhmän omien musiikki- ja tyylitoiveiden pohjalta. Etenemme rauhallisesti askel askeleelta, joten aiempaa tanssikokemusta ei tarvita. Tule haastamaan itseäsi, pitämään hauskaa ja kokemaan onnistumisen riemua rennossa ilmapiirissä.",
          },
        ],
        icon: "music", booking: "ryhma", level: "tehokas",
      },
    ],
  },
  {
    id: "hyvinvointi",
    label: "Hyvinvointi",
    path: "/hyvinvointi/",
    heading: "Pilates, rentoutus, jooga ja venyttely",
    card: "Pilatesta, rentoutusta, joogaa ja venyttelyä palautumiseen.",
    cardLink: "Hyvinvointipalvelut",
    intro:
      "Palautuminen on osa hyvinvointia. Rauhoittuminen, venyttely ja oman kehon tunteminen auttavat jaksamaan arjessa ja treenissä.",
    services: [
      {
        title: "Pilates",
        description: "Pilates on rauhallinen ja tehokas liikuntamuoto, joka vahvistaa erityisesti keskivartalon lihaksia ja parantaa kehonhallintaa. Tunnilla tehdään hallittuja liikkeitä omaan hengitykseen keskittyen. Harjoittelu sopii eri-ikäisille ja -tasoisille liikkujille. Pilatesharjoittelu auttaa parantamaan ryhtiä, tasapainoa sekä kehon kokonaisvaltaista hyvinvointia.",
        icon: "pilates", booking: "ryhma",
      },
      {
        title: "Äänimaljarentoutus",
        description: "Äänimaljarentoutus on rauhoittava hetki, jossa maljojen lempeät äänet ja värähtelyt auttavat rentoutumaan sekä irrottautumaan arjen kiireestä. Tunnilla voit pysähtyä kuuntelemaan kehoasi, syventää hengitystäsi ja antaa mielen levätä.",
        icon: "bowl", booking: "ryhma",
        suitsFor: "Kaikille, jotka kaipaavat palautumista, rauhaa ja kokonaisvaltaista hyvinvointia",
        note: "Äänimaljarentoutusta ei yleensä suositella henkilöille, joilla on sydämentahdistin, epilepsia tai vakava sydänsairaus tai jotka ovat raskaana (ensimmäinen raskauskolmannes).",
      },
      {
        title: "Kristallimaljarentoutus",
        description: "Kristallimaljarentoutus tarjoaa rauhoittavan hetken pysähtymiseen ja palautumiseen. Kristallimaljojen kirkkaat äänet ja värähtelyt johdattavat sinut lempeästi rentoutumisen äärelle, samalla kun hengitys tasaantuu ja mieli saa levätä.",
        icon: "crystal", booking: "ryhma",
        suitsFor: "Kaikille, jotka kaipaavat palautumista, rauhaa ja kokonaisvaltaista hyvinvointia",
        note: "Kristallimaljarentoutusta ei yleensä suositella ilman ennakkokeskustelua lääkärin kanssa henkilöille, joilla on epilepsia, sydämentahdistin tai muu sähköinen implantti, raskaus (ensimmäinen kolmannes), voimakas ääniherkkyys, tinnitus tai migreeni.",
      },
      {
        title: "Yin jooga",
        description: "Yin jooga on rauhallinen ja palauttava harjoitus, jossa asennoissa viivytään pidempään kehoa kuunnellen. Harjoitus tukee liikkuvuutta, rentoutumista ja läsnäoloa sekä auttaa vapauttamaan kehon jännityksiä lempeästi.",
        icon: "lotus", booking: "ryhma",
        suitsFor: "Kaikille, jotka kaipaavat pysähtymistä ja palautumista",
      },
      {
        title: "Syvävenyttely",
        description: "Syvävenyttely on rauhallinen harjoitus, jossa keskitytään kehon liikkuvuuteen ja jännitysten vapauttamiseen. Harjoituksessa edetään lempeästi ja hengitystä kuunnellen, ilman suorittamisen painetta. Anna kehollesi aikaa avautua, hengityksen kuljettaa ja mielen rauhoittua.",
        icon: "stretch", booking: "ryhma",
        suitsFor: "Palautumista, parempaa liikkuvuutta ja kehon hyvinvointia kaipaaville",
      },
      {
        // Tilataan porukalle (polttarit, tyhy-päivät, illanvietot): ei kalenterissa, vaan tarjouspyyntö
        title: "Skumppajooga",
        description: "Skumppajooga yhdistää rennon liikunnan ja kuplivan juhlatunnelman. Tunnilla tehdään helppoja, lempeitä joogaliikkeitä samalla, kun nautitaan lasillinen raikasta kuohuvaa. Laji ei vaadi lainkaan aiempaa joogataustaa, sillä tärkeintä on hauskanpito, yhdessäolo ja nauru. Skumppajooga on todella suosittu ohjelmanumero polttareihin, tyhy-päiviin ja ystäväporukoiden illanviettoihin, tuoden ripauksen arjen luksusta, rentoutta ja iloa perinteiseen kehonhuoltoon.",
        icon: "glass", booking: "tarjous",
      },
    ],
  },
  {
    id: "valmennus",
    label: "Valmennus",
    path: "/valmennus/",
    heading: "Personal training, InBody-mittaus ja luennot",
    card: "Personal training ja InBody-mittaus sinun tavoitteisiisi sekä hyvinvointiluennot ryhmille.",
    cardLink: "Tutustu valmennukseen",
    intro:
      "Valmennuksessa keskitytään sinuun: lähtötasoosi, tavoitteisiisi sekä elämäntilanteeseesi. InBody-mittaus kertoo, mikä on lähtötasosi ja miten kehitys etenee. Ohjaan myös erilaisia hyvinvointiluentoja ryhmille.",
    services: [
      {
        title: "Personal training",
        description: "Ohjelma tehdään sinun tavoitteidesi, lähtötasosi ja aikataulusi mukaan, ja kuljen mukana koko matkan.",
        icon: "person", booking: "yksilo",
        suitsFor: "Omaan tavoitteeseen, aloittelijasta kokeneeseen",
      },
      {
        title: "InBody-mittaus",
        description: "Kehonkoostumusmittaus näyttää nopeasti ja luotettavasti lihas- ja rasvatasapainon kehossa, viskeraalisen rasvan määrän sekä mm. rasvaprosentin. Konkreettinen apu mittariksi hyvinvointimatkallesi.",
        icon: "chart", booking: "yksilo",
      },
      {
        title: "Hyvinvointiluennot",
        description: "Varaa luento työpaikalle, yhdistyksen tapahtumaan tai vaikkapa ystäväporukallesi. Aiheita mm.: liikunnan ja palautumisen merkitys arjessa, oma jaksaminen ja stressinhallinta, kehonhuolto, työergonomia, ravitsemus. Mahdollisuus lisätä myös liikunnallinen hetki luentoon, esim. venyttelytauko, taukojumppa, rentoutusharjoitus, äänimaljarentoutus tai liikunnallisia tehtäviä parin kanssa.",
        icon: "lecture", booking: "tarjous",
      },
    ],
  },
];



// Palvelun osoite omalla sivullaan, esim. "Vesijumppa" → "/liikunta/#vesijumppa".
// Yläpalkin alavalikko ja tuntilistan palvelulinkit käyttävät tätä.
export function serviceHrefFor(cat: ServiceCategory, s: Service): string {
  return `${cat.path}#${serviceId(s.title)}`;
}

// Liikunnan tunnit tasoittain (kevyemmät ensin). Muilla osilla yksi ryhmä ilman otsikkoa.
export function servicesByLevel(cat: ServiceCategory): { level: ServiceLevel | null; services: Service[] }[] {
  if (!cat.services.some((s) => s.level)) return [{ level: null, services: cat.services }];
  return (Object.keys(levels) as ServiceLevel[])
    .map((level) => ({ level, services: cat.services.filter((s) => s.level === level) }))
    .filter((g) => g.services.length > 0);
}
