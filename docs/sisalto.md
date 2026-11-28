# Sisältö ja paikkamerkit

Sivustolla on paikkamerkkejä (hakasulkeissa, esim. `[HINTA] €`) niissä kohdissa,
joihin tarvitaan tietoa Amandalta. Kaikki paikkamerkit ovat `site/src/lib/`-kansiossa,
joten oikeat tiedot vaihdetaan sinne eikä komponentteihin tarvitse koskea.

Koodissa kohdat on merkitty kommentilla `TODO(Amanda)`. Ne löytää haulla:

```powershell
cd site
Select-String -Path src -Pattern "TODO\(Amanda\)" -Recurse   # PowerShell
# tai: grep -rn "TODO(Amanda)" src
```

## Pyydettävät tiedot

| # | Tieto | Missä näkyy | Tiedosto | Tila |
|---|---|---|---|---|
| 1 | **Valokuva Amandasta** | Minusta-osio | `lib/about.ts` → `photo` | ⬜ |
| 2 | **Kuva rentoutustunnilta** | Miksi liikkua -osio | `lib/photos.ts` (äänimaljat) | ✅ |
| 3 | **Minusta-teksti** omin sanoin (2 kappaletta) | Minusta-osio | `lib/about.ts` → `paragraphs` | ⬜ |
| 4 | **Koulutukset ja sertifikaatit** | Minusta-osio | `lib/about.ts` → `certifications` | ⬜ |
| 5 | **Hinnat ja kestot** jokaiselle palvelulle | Hinnasto | `lib/pricing.ts` | ⬜ |
| 6 | **Instagram-tunnus** | Instagram-osio, Footer | `lib/site.ts` → `instagram` | ⬜ |
| 7 | **Tuntilista Excelissä** (pohja `docs/pohjat/tunnit-pohja.xlsx`, ohje [excel-ja-forms.md](excel-ja-forms.md)): Amandan oma tiedosto OneDriveen ja katselulinkki | Tulevat tunnit | GitHub-salaisuus `SCHEDULE_EXCEL_URL` | ⬜ |
| 7b | **Ilmoittautumislomake**: yksi pysyvä lomake, Tunti-kysymys lyhyenä vastauksena. Microsoft vai Google Forms? | Ilmoittaudu-painikkeet | `lib/site.ts` → `signupForm`, `signupFormPrefill` | ⬜ |
| 8 | **Kumppanilogot ja käyttölupa:** ePassi, Tahko, Nilsiän Yrittäjät | Footer | `lib/site.ts` → `partners` | ⬜ |
| 9 | **Palveluiden tiedot:** liikuntatuntien jako kevyempiin ja tehokkaampiin (ehdotus: kevyemmät = vesijumppa, keppijumppa, tanssilliset; tehokkaammat = HIIT, circuit, tehotreeni, RVP), kestot ja paikkakunnat, "Sopii:"-tekstit, valmennuksen "Näin aloitetaan" -vaiheet ja jokaisen sivun johdanto omin sanoin | /liikunta/, /hyvinvointi/, /valmennus/ ja etusivun kortit | `lib/services.ts`, `pages/palvelusivu.tsx` | ⬜ |
| 9b | **Hyvinvointiluennot:** aiheet, kesto ja hinta tai "Pyydä tarjous" | /valmennus/, Hinnasto | `lib/services.ts`, `lib/pricing.ts` | ⬜ |
| 9c | **Puistojumppakuva satamasta** (kesä, sekuntikello näkyvissä): Amanda etsii ja lähettää. Muut 28.11. kuvat on otettu käyttöön | Hero tai galleria | `public/kuvat/`, `lib/photos.ts` | ⬜ |
| 10 | **Käyttöehtojen tiedot:** arvonlisävero, maksutavat, peruutusaika ja -maksu (yksilöpalvelut ja ryhmätuntien ilmoittautumiset) | Käyttöehdot | `pages/kayttoehdot.tsx` | ⬜ |
| 11 | **Säilytysajat:** ilmoittautumisten poisto (esim. kauden päätyttyä), InBody-tulokset: säilytetäänkö ja missä muodossa | Tietosuojaseloste | `pages/tietosuoja.tsx` | ⬜ |
| 12 | **Taustavideo heroon** (vapaaehtoinen): 10–20 s vaakavideo tunnilta tai Tahkon maisemasta, ei ääntä, ei tunnistettavia asiakkaita ilman lupaa | Etusivun yläosa (hero) | `lib/site.ts` → `heroVideo` | ⬜ |
| 13 | **Heron luottamusrivi:** pääkoulutus yhdellä rivillä ja ohjaajavuodet | Etusivun yläosa | `hero/Hero.tsx` → `trust` | ⬜ |

## Tarkistettavat asiat

| Asia | Huomio | Tila |
|---|---|---|
| RVP | Sivulla tulkittu "reidet, vatsa ja pakarat" | ⬜ |
| Palvelukuvaukset | Luonnokset, Amanda voi korjata omalla äänellään (`lib/services.ts`) | ⬜ |
| Fontit | Suunnitelmassa Lora + Inter, toteutuksessa Cormorant Garamond + Jost (mockup B) | ⬜ |
| Hero | Valittu: teksti vasemmalla, omat kuvat tai video ilman huntua, seuraava tunti tuntilistasta. Vaihtoehdot A–C poistettu 11/2026 (git-historiassa) | ✅ |

## Saadut kuvat

Tunneilta saadut kuvat ovat `lib/photos.ts`-tiedostossa. Käytössä: Miksi liikkua -osio
(äänimaljat) ja Instagram-osion väliaikaiset kuvat.

| Kuva | Tila |
|---|---|
| vesijumppa-allas, joogasali, ulkotreeni-kentta, sekuntikello-kentta, aanimaljat, aanimaljat-jarvi | ✅ Käytössä |
| inbody-mittaus, joogablokit | ✅ Käytössä (pieni koko 480 px, isompi versio olisi parempi) |
| joogablokit-matto | ⚠️ Ei käytössä: näyttää kuvapankkikuvalta, lähde ja käyttöoikeus vahvistettava |

## Kuvien ohjeet

- **Muoto:** JPG tai WebP, vähintään 1600 px leveä. Kuvat pienennetään ennen kuin ne viedään sivulle.
- **Sijainti:** alkuperäiset kansioon `materiaalit/kuvat/` (ei versionhallinnassa), sivulla käytettävät kansioon `site/public/kuvat/`.
- **Lupa:** kuvissa näkyviltä asiakkailta tarvitaan lupa julkaisuun.
- **Alt-teksti:** jokaiselle kuvalle lyhyt kuvaus, esim. "Amanda ohjaa vesijumppaa Tahkolla".
