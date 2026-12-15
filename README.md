# Tahkon Amanda – verkkosivusto

[![CI](https://github.com/PennasenKake/Liikunta_hyvinvointi_web/actions/workflows/ci.yml/badge.svg)](https://github.com/PennasenKake/Liikunta_hyvinvointi_web/actions/workflows/ci.yml)

> **EN:** Website for a fitness and wellbeing business in Tahko, Finland. Vite + Preact (React API), TypeScript and Tailwind CSS v4, every page prerendered to static HTML. The class schedule is read from the owner's Excel file at build time, and each class gets its own pre-filled sign-up form link. Production runs on a Cloudflare Worker that checks the Excel every 15 minutes and redeploys only when something changed. Local SEO with structured data, WCAG 2.2 AA accessibility, no cookies or third-party requests. Covered by Vitest, Playwright (desktop + mobile, axe) and GitHub Actions CI.

Verkkosivusto Tahkon Amandalle: ryhmäliikuntaa, rentoutusta, valmennusta ja hyvinvointipaketteja
yrityksille. Toiminta-alue: Tahko, Siilinjärvi, Kuopio ja Rautavaara.

![Tahkon Amandan verkkosivuston etusivu työpöydällä ja puhelimessa](docs/kuvat/esikatselu.jpg)

🔗 **Sivusto:** tahkonamanda.fi *(julkaistaan, kun käyttöönotto on valmis)*
🔍 **Testiversio:** [pennasenkake.github.io/Liikunta_hyvinvointi_web](https://pennasenkake.github.io/Liikunta_hyvinvointi_web/) *(GitHub Pages, ei hakukoneissa)*

## Sivut

| Osoite | Sisältö |
|---|---|
| `/` | Hero, palvelukortit, tulevat tunnit, Miksi liikkua, hinnasto, Minusta, hengitysharjoitus, Instagram, yhteystiedot |
| `/liikunta/` | Ryhmäliikunta tasoittain: kevyemmät ja tehokkaammat tunnit |
| `/hyvinvointi/` | Pilates, ääni- ja kristallimaljarentoutus, yin jooga, syvävenyttely, skumppajooga |
| `/valmennus/` | Personal training, InBody-mittaus, hyvinvointiluennot |
| `/ryhmille/` | Paketit yrityksille ja ryhmille, tarjouspyyntö paketin nimellä |
| `/kayttoehdot/` ym. | Käyttöehdot, tietosuojaseloste, evästeasetukset, saavutettavuusseloste |
| 404 | Oma virhesivu oikopolkuineen |

Palvelut, paketit, hinnat ja Minusta-teksti ovat datana kansiossa `site/src/lib/`
(`services.ts`, `groups.ts`, `pricing.ts`, `about.ts`). Uusi palvelu näkyy automaattisesti
omalla sivullaan, päävalikon alavalikossa, etusivun kortissa ja rakennetiedossa.

## Ominaisuudet

**Tunnit ja ilmoittautuminen**
- Tuntilista Amandan Excelistä (OneDrive-jakolinkki), seuraavat 60 päivää. Tila *Täynnä* tai *Peruttu* suoraan Excelissä.
- Jokaisella tunnilla oma ilmoittautumislinkki: lomake avautuu tunti valmiiksi täytettynä (Google Forms tai Microsoft Forms)
- Lisäys omaan kalenteriin (.ics ja Google), jakaminen, peruutus sähköpostilla
- Palvelukortissa linkki palvelun seuraavaan tuntiin

**Sisältö ja ulkoasu**
- Oma ilme: käsin piirretyt SVG-lootusmandalat, Tahkon tunturisiluetti osioiden välissä, vaihtuvat omat kuvat herossa (pysäytettävissä)
- Minusta-osion kuvakaruselli ja koulutukset, allekirjoitus käsialafontilla
- Ajastettu 4–7–8-hengitysharjoitus, jossa lootus ohjaa rytmiä
- Yhteydenotot, ajanvaraukset ja tarjouspyynnöt valmiiksi täytettyinä sähköposteina
- Päävalikko alavalikkoineen ja kuvakkeineen, mobiilivalikko

**Hakukoneet ja tekoälyhaut**
- Jokainen sivu valmiina HTML:nä: sisältö näkyy ilman JavaScriptiä
- Sivukohtainen otsikko, kuvaus, canonical-osoite ja jakokuva
- Rakennetieto: LocalBusiness (palvelualue, yrittäjä koulutuksineen, palveluluettelot, hinnat), WebSite, Event (tunnit), BreadcrumbList
- `sitemap.xml`, `robots.txt`, manifest. Paikkamerkkivahti estää keskeneräisten tekstien julkaisun.
- Tarkemmin: [docs/seo.md](docs/seo.md)

**Laatu ja yksityisyys**
- Saavutettavuus WCAG 2.2 AA: ohituslinkki, näppäimistötuki, kontrastit, ei itsestään vaihtuvia karuselleja ilman pysäytystä, `prefers-reduced-motion`
- Ei evästeitä, ei seurantaa, ei pyyntöjä kolmansille osapuolille (fontit ja kuvat omina tiedostoina)

**Tulossa**
- [ ] Instagram-julkaisut Beholdin syötteestä (haetaan buildissa, kuvat omina tiedostoina)
- [ ] Tuotantojulkaisu osoitteeseen tahkonamanda.fi

## Arkkitehtuuri

```
Amandan Excel (OneDrive) ──┐
                           ▼
GitHub Actions: haku → build → esirenderöinti ──► Cloudflare Worker (tuotanto)
        ▲                                              │  staattiset sivut + _headers
        └──── ajastin 15 min / "Päivitä nyt" ──────────┘  julkaisu vain, jos tunnit tai koodi muuttuivat
```

`npm run build` tekee neljä vaihetta:

1. `tsc -b` tarkistaa tyypit
2. `vite build` rakentaa selainversion kansioon `dist/`
3. `vite build --ssr src/entry-server.tsx` rakentaa saman sovelluksen Node.js-versioksi
4. `scripts/prerender.mjs` renderöi jokaisen reitin (`src/routes.tsx`) valmiiksi HTML:ksi sekä `404.html`, `sitemap.xml` ja `robots.txt`

Selaimessa Preact herättää valmiin HTML:n eloon (hydraatio). Palvelinta ei tarvita.

**Tuotanto** ([docs/tuotanto.md](docs/tuotanto.md)): yksi Cloudflare Worker (`cloudflare/`) tarjoilee sivut ja
käynnistää 15 minuutin välein GitHubin [`tuotanto.yml`](.github/workflows/tuotanto.yml)-työnkulun. Työnkulku hakee
tunnit, laskee niistä tunnisteen ja julkaisee vain, jos se poikkeaa julkaistusta (`/tunnit-tunniste.txt`).
Amanda voi pyytää päivitystä heti salaisesta `/paivita`-osoitteesta.

**Haarat:** `main` julkaistaan GitHub Pages -testiversioon ([`pages.yml`](.github/workflows/pages.yml), esimerkkitunnit, noindex),
`tuotanto` osoitteeseen tahkonamanda.fi. Muutokset tarkistetaan testiversiosta ja viedään tuotantoon PR:llä `main → tuotanto`.
Amandan tuntimuutokset tulevat tuotantoon ajastimella ilman PR:ää.

## Hakemistorakenne

```
├── site/                  Sivusto (Vite + Preact, React-rajapinta)
│   ├── e2e/               Playwright-testit (työpöytä ja mobiili, axe-saavutettavuus)
│   ├── public/            Kuvat, logo, koristeet, ikonit, jakokuva, _headers
│   ├── scripts/           prerender, fetch-calendar/-excel, optimize-images, tunnit-tunniste, serve
│   └── src/
│       ├── routes.tsx     Sivut, otsikot ja kuvaukset
│       ├── pages/         Etusivu, palvelusivut, Ryhmille, lakisivut, 404
│       ├── components/    layout/ · sections/ (hero/) · ui/
│       └── lib/           Sisältö (palvelut, paketit, hinnat, Minusta) ja apufunktiot
├── cloudflare/            Tuotannon Worker: sivut, ajastin, /paivita (wrangler)
├── docs/                  Dokumentaatio
└── .github/               CI, testiversio, tuotanto, Excel-testi, Dependabot
```

Tarkempi rakenne: [docs/hakemistorakenne.md](docs/hakemistorakenne.md)

| Dokumentti | Sisältö |
|---|---|
| [docs/excel-ja-forms.md](docs/excel-ja-forms.md) | Tuntilista Excelistä ja ilmoittautumislomake |
| [docs/tuotanto.md](docs/tuotanto.md) | Cloudflare-käyttöönotto, tarkistukset ja vianetsintä |
| [docs/sisalto.md](docs/sisalto.md) | Asiakkaalta odotettava sisältö ja avoimet kohdat |
| [docs/seo.md](docs/seo.md) | Hakukoneoptimointi ja rakennetieto |
| [docs/tietoturvatarkistus.md](docs/tietoturvatarkistus.md) | Julkaisua edeltävä tietoturvatarkistus |
| [docs/luovutus.md](docs/luovutus.md) | Ohjeet Amandalle |
| [docs/kalenteri.md](docs/kalenteri.md) | Tuntikalenterin tekninen toiminta (Excel, varalla Google-kalenteri) |

## Käynnistys paikallisesti

Vaatimukset: Node.js 22.12 tai uudempi.

```bash
cd site
npm install
npm run dev
```

Sivu aukeaa osoitteeseen http://localhost:5173. Ilman Excel-linkkiä sivulla näkyvät esimerkkitunnit.

| Komento | Tarkoitus |
|---|---|
| `npm run dev` | Kehityspalvelin |
| `npm run check` | Tyyppitarkistus, oxlint ja yksikkötestit (aja ennen committia) |
| `npm run build` | Tuotantobuild ja esirenderöinti (`dist/`) |
| `node scripts/serve.mjs` | Tarjoilee `dist/`-kansion kuten oikea hosting, http://localhost:4173 |
| `npm run test:e2e` | Selaintestit työpöytä- ja mobiiliprofiililla (tekee buildin itse) |
| `npm run build:pages` | Build GitHub Pages -testiversiota varten |
| `JULKAISU=1 npm run build` | Julkaisubuild: pysähtyy, jos tekstissä on hakasulkeita (`[HINTA]`) |
| `cd cloudflare && npm test` | Workerin testit |

Ennen ensimmäistä selaintestien ajoa: `npx playwright install chromium`.

## Testit ja CI

- **Vitest**: sisältö, rakennetieto, hinnat, kalenteri, Excel-luku, CSP-tiiviste, tunnit-tunniste
- **Playwright**: navigaatio ja alavalikot, palvelusivut, Ryhmille, kalenteri ja ilmoittautumislinkit, karusellit, hinnasto, 404, sivukartta ja rakennetieto, axe-saavutettavuus jokaisella sivulla, ei vaakavieritystä 320–1440 px
- **Worker**: `/paivita`-avaimen tarkistus, päällekkäisten ajojen esto, otsakkeet
- **GitHub Actions** ([`ci.yml`](.github/workflows/ci.yml)): kaikki yllä jokaisesta pushista ja pull requestista. Toimintojen versiot on lukittu SHA-tunnisteeseen, ja Dependabot ehdottaa päivitykset.

## Tietoturva

- Staattinen sivu: ei tietokantaa, kirjautumista, omia lomakkeita eikä maksuja. Ilmoittautumiset menevät Amandan lomakepalveluun, eikä osallistujien tietoja tuoda sivustolle.
- Salaisuudet (Excelin jakolinkki, Cloudflare-tunnukset, Workerin `PAIVITYS_AVAIN` ja `GITHUB_TOKEN`) ovat vain GitHubin `tuotanto`-ympäristössä ja Workerin salaisuuksissa, ei koskaan selaimessa. Vite päästää selaimeen vain `VITE_`-alkuiset muuttujat, joten niihin ei laiteta salaisuuksia.
- `/paivita` vaatii vähintään 20 merkin avaimen, joka tarkistetaan vakioajassa. Väärä avain saa saman 404-vastauksen kuin olematon sivu.
- HTTP-otsakkeet (CSP, HSTS, X-Frame-Options ym.) ja välimuisti: [`site/public/_headers`](site/public/_headers). Yksikkötesti varmistaa, että CSP sallii sivun ainoan inline-skriptin.

Malli ympäristömuuttujille: [`site/.env.example`](site/.env.example). Sivusto toimii myös ilman niitä.

## Oikeudet

Koodi on julkisesti nähtävissä portfoliotarkoituksessa. Logo, tekstit, kuvat ja kuvitukset ovat
Tahkon Amandan omaisuutta, eikä niitä saa käyttää ilman lupaa. Tarkemmin: [LICENSE](LICENSE).

## Tekijä

Eero Korhonen – [github.com/PennasenKake](https://github.com/PennasenKake)
