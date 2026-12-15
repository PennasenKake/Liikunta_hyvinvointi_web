# Tuotanto: Cloudflare, ajastin ja Päivitä nyt

Tuotantosivusto (tahkonamanda.fi) toimii Cloudflare Workersissa ilmaisella paketilla. Sama Worker:

1. **tarjoilee sivuston:** valmiit tiedostot `site/dist`, otsakkeet `site/public/_headers`
2. **ajastaa päivityksen:** 15 minuutin välein se käynnistää GitHubin työnkulun `.github/workflows/tuotanto.yml`
3. **tarjoaa Päivitä nyt -sivun:** Amandan kirjanmerkki `/paivita?avain=…` käynnistää saman työnkulun heti

```
Amanda → Excel (OneDrive)
              │  ladataan 15 min välein
Cloudflare-ajastin ──► GitHub Actions: tuotanto.yml
Päivitä nyt ─────────►   1. tunnit Excelistä
push tuotantoon ─────►   2. tunniste = tunnit + koodin versio
                         3. sama kuin julkaistussa? → loppu (noin 1 min)
                         4. muuten: JULKAISU=1 build → wrangler deploy
                                     │
                         Cloudflare Workers: tahkonamanda.fi
```

Muuttumaton ajo ei julkaise mitään, joten turhia julkaisuja ei synny. Päättynyt tunti putoaa listalta,
jolloin tunniste muuttuu ja sivu päivittyy itsestään.

| Tiedosto | Tehtävä |
|---|---|
| `cloudflare/src/index.js` | Worker: ajastin, Päivitä nyt, 404-ohjaus |
| `cloudflare/wrangler.jsonc` | Workerin asetukset: tiedostot, ajastin, verkkotunnus |
| `cloudflare/scripts/tarkista-dist.mjs` | Estää julkaisun omalta koneelta tai testibuildista |
| `cloudflare/test/index.test.mjs` | Workerin testit (`npm test`, ajetaan CI:ssä) |
| `site/scripts/tunnit-tunniste.mjs` | Julkaisun tarpeen tunnistus |
| `.github/workflows/tuotanto.yml` | Haku, vertailu, build ja julkaisu |

## Haarat: testi ja tuotanto

| Haara | Julkaisu | Tunnit | Päivittyy |
|---|---|---|---|
| `main` | GitHub Pages -testiversio (noindex), `pages.yml` | Esimerkkitunnit (6 viikkoa, eivät vanhene) | Jokaisesta mainiin yhdistetystä PR:stä ja kerran yössä |
| `tuotanto` | tahkonamanda.fi (Cloudflare), `tuotanto.yml` | Amandan Excel | PR:stä `main → tuotanto` ja 15 min ajastimella |

Työnkulku:

1. Muutos omaan haaraan → PR mainiin → CI vihreä → yhdistä.
2. Tarkista testiversio (pennasenkake.github.io/Liikunta_hyvinvointi_web).
3. PR `main → tuotanto` → CI vihreä → yhdistä. Tuotanto julkaistaan muutamassa minuutissa.

Amandan Excelin muutokset eivät odota PR:ää: ajastin ajaa julkaisun tuotanto-haarasta 15 minuutin
välein (`GITHUB_REF` tiedostossa `cloudflare/wrangler.jsonc`). Haara rajaa vain koodin ja tekstien muutokset.

Älä tee muutoksia suoraan `tuotanto`-haaraan. Kiireellinenkin korjaus tehdään mainiin ja viedään heti
eteenpäin, jotta haarat eivät eriydy. Dependabotin PR:t menevät mainiin ja testataan siis aina ensin testiversiossa.

## Kustannukset

0 €. Workersin ilmaisessa paketissa on 100 000 pyyntöä päivässä ja 5 ajastinta. Sivuston tiedostojen
pyyntöjä ei lasketa kiintiöön, vain Päivitä nyt -sivu ja 404-sivut. GitHub Actions on julkisessa
repossa maksuton (noin 96 lyhyttä ajoa vuorokaudessa).

## Pohjustus ennen julkaisua

Kaiken alla olevan voi tehdä jo nyt: sivusto ei näy tahkonamanda.fi:ssä, eikä mikään muutu Amandan
sähköpostissa, ennen kuin nimipalvelimet vaihdetaan ja `TUOTANTO_KAYTOSSA` on `true`.

| # | Vaihe | Kuka | Nyt? | Ohje |
|---|---|---|---|---|
| 1 | Cloudflare-tili, Eero jäseneksi | Amanda + Eero | ✅ | Vaihe 1, kohta 1 |
| 2 | Verkkotunnus Cloudflareen, **DNS-tietueiden tarkistus** | Eero | ✅ | Vaihe 1, kohta 2 |
| 3 | Nimipalvelimien vaihto Zonerissa | Eero | ⏳ julkaisupäivänä | Vaihe 1, kohta 3 |
| 4 | GitHub-tunnus Workerille | Eero | ✅ | Vaihe 2 |
| 5 | Cloudflare-tunnus GitHubille | Eero | ✅ | Vaihe 3 |
| 6 | Ympäristö `tuotanto` ja salaisuudet, myös Amandan Excel | Eero | ✅ | Vaihe 4 |
| 7 | Amandan Excelin testi | Eero | ✅ | Actions → Excel-testi, lähde **tuotanto** |
| 8 | `tuotanto`-haara ja suojaus | Eero | ✅ kun haaramalli on mainissa | Vaihe 4 |
| 9 | Workerin salaisuudet (`GITHUB_TOKEN`, `PAIVITYS_AVAIN`) | Eero | ✅ | Vaihe 5 |
| 10 | `routes` päälle, `TUOTANTO_KAYTOSSA = true`, ensimmäinen julkaisu | Eero | ⏳ kun paikkamerkit on täytetty | Vaihe 5 |
| 11 | Amandan kirjanmerkki | Eero → Amanda | ⏳ julkaisun jälkeen | Vaihe 6 |

Ensimmäinen julkaisu odottaa sisältöä: `JULKAISU=1`-build pysähtyy, kun sivulla on vielä paikkamerkkejä
(`[kesto]`, käyttöehtojen hakasulkeet, `[INSTAGRAM-TUNNUS]`). Tämä on tarkoituksellista.

## Käyttöönotto

Tee vaiheet järjestyksessä. Tilit ovat Amandan nimissä, Eero saa niihin hallintaoikeuden.

### 1. Cloudflare-tili ja verkkotunnus

1. Amanda luo tilin osoitteessa dash.cloudflare.com ja kutsuu Eeron jäseneksi (Manage Account → Members, rooli Administrator).
2. **Add a domain** → `tahkonamanda.fi` → Free. Cloudflare hakee nykyiset DNS-tietueet ja näyttää kaksi nimipalvelinta.
   **Ennen nimipalvelimien vaihtoa vertaa tietueet Zonerin DNS-hallintaan:** Cloudflaressa pitää olla samat
   `MX`-, `TXT` (SPF, DKIM, DMARC) ja `autodiscover`/`mail`-tietueet kuin Zonerissa, muuten @tahkonamanda.fi-sähköposti
   lakkaa toimimasta vaihdon jälkeen. Sähköpostitietueet **DNS only** (harmaa pilvi), ei Proxied.
   Ota kuvakaappaus Zonerin tietueista talteen ennen vaihtoa.
3. Vaihda nimipalvelimet verkkotunnuksen välittäjällä (esim. Zoner) Cloudflaren antamiin. Voimaan yleensä tunneissa.
   Tee tämä vasta julkaisupäivänä: siihen asti nykyinen tilanne (Zonerin DNS) pysyy ennallaan.
4. Kun verkkotunnus on aktiivinen:
   - SSL/TLS → Overview → **Full (strict)**, Edge Certificates → **Always Use HTTPS** päälle.
   - DNS: lisää `www` (CNAME `tahkonamanda.fi`, Proxied), jotta uudelleenohjaus toimii.
   - Rules → **Redirect Rules** → mallista "Redirect from WWW to root": `www.tahkonamanda.fi/*` → `https://tahkonamanda.fi/${1}`, 301.
   - Security → Bots: **Bot Fight Mode pois päältä.** Se asettaa evästeen `__cf_bm`, ja evästesivu lupaa,
     ettei sivusto aseta evästeitä. Jos se halutaan päälle, päivitä `site/src/pages/evasteet.tsx`.
   - Security → Bots / AI Crawl Control: hakukoneet ja tekoälyhaut (Search) sallituiksi. Sivu haluaa näkyä myös ChatGPT:n ja muiden vastauksissa.
5. **Älä ota Cloudflaren Email Routingia käyttöön**, kun sähköposti on Zonerilla: se korvaa MX-tietueet, ja
   Zonerin postilaatikko lakkaa saamasta viestejä. Email Routing on vaihtoehto vain, jos postilaatikkoa ei hankita.

### 2. GitHub-tunnus Workerille

GitHub → Settings → Developer settings → **Fine-grained personal access tokens** → Generate:

- Resource owner: PennasenKake, Repository access: **Only select repositories** → `Liikunta_hyvinvointi_web`
- Permissions → Repository → **Actions: Read and write** (ei muita)
- Expiration: 1 vuosi. Lisää kalenteriin muistutus uusia tunnus kuukautta ennen.

Tunnuksella voi vain käynnistää ja lukea tämän repon työnkulkuja. Se ei pääse koodiin eikä muihin repoihin.

### 3. Cloudflare-tunnus GitHubille

Cloudflare → My Profile → API Tokens → Create Token → **Edit Cloudflare Workers** -malli:

- Account Resources: **vain Amandan tili**. Zone Resources: **vain tahkonamanda.fi**.
- Kopioi myös **Account ID** (Workers & Pages -sivun oikeasta reunasta).

### 4. GitHubin asetukset

Settings → **Environments** → New environment `tuotanto`:

- Deployment branches: **Selected branches** → `tuotanto`. Salaisuudet (Cloudflare-tunnukset ja Amandan
  Excel-linkki) eivät silloin ole muiden haarojen käytössä.
- Environment secrets:
  - `CLOUDFLARE_API_TOKEN`: vaiheen 3 tunnus
  - `CLOUDFLARE_ACCOUNT_ID`: vaiheen 3 tilin tunnus
  - `SCHEDULE_EXCEL_URL`: Amandan Excelin jakolinkki. **Vain katseluoikeus**: avaa linkki yksityisessä ikkunassa ja
    varmista, ettei kynävalikossa ole *Muokkaus*-vaihtoehtoa (docs/excel-ja-forms.md, vaihe 6). Muokkauslinkillä kuka
    tahansa linkin saanut voisi muuttaa sivun tunteja. Repon samanniminen salaisuus jää Eeron testi-Exceliksi.
- Environment variables:
  - `TUOTANTO_URL` = `https://tahkonamanda.fi` (ei kauttaviivaa loppuun)

Komentoriviltä (GitHub CLI, kysyy arvon piilossa eikä tallenna sitä komentohistoriaan):

```powershell
gh api -X PUT repos/PennasenKake/Liikunta_hyvinvointi_web/environments/tuotanto
gh secret set SCHEDULE_EXCEL_URL --env tuotanto
gh secret set CLOUDFLARE_API_TOKEN --env tuotanto
gh secret set CLOUDFLARE_ACCOUNT_ID --env tuotanto
gh variable set TUOTANTO_URL --env tuotanto --body "https://tahkonamanda.fi"
```

Testaa Amandan Excel heti: **Actions → Excel-testi → Run workflow → lahde: tuotanto**. Lokissa pitää näkyä
tulevat tunnit ilman hylättyjä rivejä. Kun ympäristö on rajattu tuotanto-haaraan, valitse ajossa
*Use workflow from: tuotanto*.

Tuotanto-haara ja sen suojaus:

```powershell
git switch main
git pull
git switch -c tuotanto
git push -u origin tuotanto
```

Settings → **Rules** → Rulesets → New branch ruleset, kohteena `tuotanto`:

- Restrict deletions ja Block force pushes
- Require a pull request before merging
- Require status checks to pass: CI-työnkulun tarkistukset

Settings → Secrets and variables → Actions → **Variables** (repon muuttuja, ei ympäristön):

- `TUOTANTO_KAYTOSSA` = `true`, vasta kun vaiheet 1–5 on tehty. Siihen asti tuotantotyönkulku ohitetaan.

### 5. Workerin salaisuudet ja ensimmäinen julkaisu

Omalla koneella, kerran:

```powershell
cd cloudflare
npm ci
npx wrangler login                      # Amandan Cloudflare-tili (tai Eero jäsenenä)
npx wrangler secret put GITHUB_TOKEN    # liitä vaiheen 2 tunnus
node -e "console.log(require('crypto').randomBytes(24).toString('base64url'))"
npx wrangler secret put PAIVITYS_AVAIN  # liitä yllä tulostunut avain
```

Salaisuudet säilyvät Workerissa julkaisujen yli. Ensimmäinen `secret put` voi luoda tyhjän Workerin, ja se on normaalia.

Ota oma verkkotunnus käyttöön tiedostossa `cloudflare/wrangler.jsonc` poistamalla `routes`-rivin kommentti.
Vie muutos PR:llä mainiin ja sieltä tuotantoon. Aseta sitten `TUOTANTO_KAYTOSSA = true` ja käynnistä Actions → Tuotanto →
Run workflow, **pakota** valittuna. Kun sivu toimii omassa osoitteessaan, vaihda `workers_dev` arvoon `false`.

Älä aja `npm run deploy` omalla koneella: se korvaisi koko sivuston paikallisella `dist`-kansiolla.
`tarkista-dist.mjs` estää sen, jos kansio ei ole tuotantotyönkulun tekemä.

### 6. Amandan kirjanmerkki

`https://tahkonamanda.fi/paivita?avain=<PAIVITYS_AVAIN>`

Lähetä linkki Amandalle Signalilla tai tekstiviestillä, ei sähköpostilla. Pyydä häntä tallentamaan se
puhelimen kirjanmerkiksi. Sivu ei käynnistä mitään avattaessa (linkkien esikatselut eivät laukaise
päivitystä), vaan vasta painikkeesta. Jos linkki leviää, vaihda avain (`npx wrangler secret put PAIVITYS_AVAIN`)
ja lähetä uusi linkki. Pahimmillaankin vuotanut avain antaa vain käynnistää päivityksen, joka on jo käynnissä
15 minuutin välein.

## Tarkistus käyttöönoton jälkeen

| # | Testi | Odotettu tulos |
|---|---|---|
| 1 | Actions → Tuotanto → Run workflow, pakota | Vihreä, yhteenvedossa "julkaistaan", sivu toimii osoitteessa |
| 2 | Odota 15 min | Actionsissa uusi ajo "Tuotanto (ajastin)", yhteenveto "ennallaan", kesto noin 1 min |
| 3 | Lisää Exceliin testitunti, odota enintään 20 min | Tunti näkyy sivulla |
| 4 | Merkitse tunti Täynnä, paina Päivitä nyt | "Päivitys käynnistyi", Täynnä näkyy noin 3 minuutissa |
| 5 | Poista testitunti | Katoaa sivulta seuraavassa päivityksessä |
| 6 | `/paivita` ilman avainta tai väärällä | Sivuston 404-sivu |
| 7 | `http://www.tahkonamanda.fi/tietosuoja/` | Ohjaus osoitteeseen `https://tahkonamanda.fi/tietosuoja/` |
| 8 | securityheaders.com | A tai parempi |
| 9 | Workers → tahkonamanda → Logs | Rivit "ajastin: kaynnistetty", ei virheitä |

## Vianetsintä

| Oire | Syy ja korjaus |
|---|---|
| Lokissa `GitHub vastasi 401` | GitHub-tunnus vanhentunut tai väärä: uusi tunnus (vaihe 2) ja `secret put GITHUB_TOKEN` |
| Lokissa `GitHub vastasi 404` | Väärä repo `wrangler.jsonc`:ssä, tai tunnukselta puuttuu oikeus tähän repoon |
| Tuotanto-ajo ohitetaan heti | `TUOTANTO_KAYTOSSA` ei ole `true` (repon muuttuja), tai ajo käynnistettiin muusta kuin `tuotanto`-haarasta |
| Muutos näkyy testiversiossa mutta ei tahkonamanda.fi:ssä | PR `main → tuotanto` puuttuu. Ajastin julkaisee tuotanto-haaran koodia |
| Lokissa `GitHub vastasi 422` | `tuotanto`-haaraa ei ole, tai `GITHUB_REF` (wrangler.jsonc) on väärin |
| Build kaatuu: paikkamerkkejä | `JULKAISU=1`: sivulla on vielä `[HINTA]`-tyyppisiä kohtia. Täydennä sisältö |
| Build kaatuu: esimerkkitunnit | `SCHEDULE_EXCEL_URL` puuttuu ympäristöstä `tuotanto` |
| Tuntien haku kaatuu | Amanda siirsi tai nimesi tiedoston uudelleen: uusi jakolinkki salaisuudeksi. Sivu pysyy edellisessä versiossa |
| Julkaisu joka 15 min, vaikka mikään ei muutu | `TUOTANTO_URL` väärin, tai Cloudflaren bottisuoja estää GitHubin haun `tunnit-tunniste.txt`:stä. Salli polku Security → WAF -poikkeuksella |
| Ajastin ei käynnisty | Workers → tahkonamanda → Settings → Trigger Events: `*/15 * * * *` näkyvissä |

## Testiversio

GitHub Pages -testiversio (pages.yml) julkaistaan `main`-haarasta **esimerkkitunneilla** (kuusi viikkoa
eteenpäin, lasketaan joka buildissa, joten ne eivät vanhene) ja päivittyy kerran yössä. Testiversioon ei anneta
Excel-salaisuuksia, joten Amandan tunnit näkyvät vain tuotannossa. Se on noindex-tilassa eikä kilpaile tuotantosivun kanssa.
Testiversiossa tarkistetaan jokainen muutos ennen PR:ää `main → tuotanto`.
