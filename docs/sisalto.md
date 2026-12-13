# Sisältö ja avoimet kohdat

Sisältö on kansiossa `site/src/lib/` (palvelut, paketit, hinnat, Minusta, yhteystiedot), joten
tekstit vaihdetaan sinne eikä komponentteihin tarvitse koskea. Kävijälle näkyvät keskeneräiset kohdat
ovat hakasulkeissa (esim. `[kesto]`), ja `JULKAISU=1 npm run build` pysähtyy, jos niitä on jäljellä.

Koodissa avoimet kohdat on merkitty kommentilla `TODO(Amanda)`:

```powershell
cd site
Select-String -Path src -Pattern "TODO\(Amanda\)" -Recurse   # PowerShell
# tai: grep -rn "TODO(Amanda)" src
```

Tila 13.12.2026. ✅ = valmis, ⏳ = osittain, ⬜ = odottaa Amandaa.

## Pyydettävät tiedot

| # | Tieto | Missä näkyy | Tiedosto | Tila |
|---|---|---|---|---|
| 1 | Amandan kuvat | Minusta-karuselli, Ryhmille | `lib/about.ts`, `lib/photos.ts` | ✅ |
| 2 | Minusta-teksti ja koulutukset | Minusta-osio | `lib/about.ts` | ✅ |
| 3 | Heron luottamusrivi (koulutus ja ohjaajavuodet) | Etusivun yläosa | `hero/Hero.tsx` → `trust` | ✅ |
| 4 | Palveluiden tekstit, tasojako, Sopii-rivit, valmennuksen vaiheet ja sivujen johdannot | Palvelusivut, etusivun kortit | `lib/services.ts`, `pages/palvelusivu.tsx` | ✅ Hyväksytty 13.12. |
| 5 | Ryhmille-paketit ja Skumppajooga | /ryhmille/, /hyvinvointi/ | `lib/groups.ts`, `lib/services.ts` | ✅ |
| 6 | Hinnat | Hinnasto | `lib/pricing.ts` | ⏳ Vesijumpan `[kesto]` ja muiden ryhmätuntien kertahinnat puuttuvat |
| 7 | Tahkon Aistipolun kesto | /ryhmille/, Hinnasto | `lib/groups.ts`, `lib/pricing.ts` | ⏳ Osat 50–70 min, otsikossa 70–90 min |
| 8 | Instagram-tunnus | Alatunniste, Instagram-osio | `lib/site.ts` → `instagram` | ⬜ |
| 9 | Tuntilista Amandan Excelissä ja katselulinkki ([excel-ja-forms.md](excel-ja-forms.md)) | Tulevat tunnit | GitHub-salaisuus `SCHEDULE_EXCEL_URL` | ⬜ |
| 10 | Amandan ilmoittautumislomake | Ilmoittaudu-painikkeet | `lib/site.ts` → `signupForm`, `signupFormPrefill` | ⬜ Nyt Eeron testilomake |
| 11 | Kumppanit (ePassi, Tahko, Nilsiän Yrittäjät): voimassa ja käyttölupa | Alatunniste | `lib/site.ts` → `partners` | ⬜ |
| 12 | Käyttöehdot: arvonlisävero, maksutavat, peruutusaika ja -maksu | Käyttöehdot | `pages/kayttoehdot.tsx` | ⬜ |
| 13 | Säilytysajat: ilmoittautumiset, InBody-tulokset | Tietosuojaseloste | `pages/tietosuoja.tsx` | ⬜ |
| 14 | Nimi: Laakkonen vai Taskinen, ja @tahkonamanda.fi-sähköposti | Kaikkialla | `lib/site.ts`, `lib/seo.ts` | ⬜ |
| 15 | Puistojumpan satamakuva ja isommat alkuperäiset (äänimaljat Tahko-seinällä, uimahalli, kenttä: nyt 480 px) | Hero, Ryhmille | `public/kuvat/` samoilla nimillä | ⬜ |
| 16 | Taustavideo heroon (vapaaehtoinen) | Etusivun yläosa | `lib/site.ts` → `heroVideo` | ⬜ |

Kun kohdat 6–14 ovat valmiit, päivitä saavutettavuusselosteen "Tunnetut puutteet" (`pages/saavutettavuus.tsx`).

## Kuvien ohjeet

- **Muoto:** JPG tai WebP, vähintään 1600 px leveä. Pystykuvat (3:4) sopivat heroon ja kortteihin. Kuvat pienennetään ja metatiedot poistetaan buildissa (`scripts/optimize-images.mjs`).
- **Sijainti:** alkuperäiset kansioon `materiaalit/kuvat/` (ei versionhallinnassa), sivulla käytettävät kansioon `site/public/kuvat/`.
- **Lupa:** kuvissa näkyviltä asiakkailta tarvitaan lupa julkaisuun. Ei kuvapankki- eikä tekoälykuvia.
- **Alt-teksti:** jokaiselle kuvalle lyhyt kuvaus `lib/photos.ts`-tiedostoon.
