// savutesti.spec.ts: sivuston tärkeimpien toimintojen savutestit.
// Jokainen testi ajetaan kahdesti: työpöytä- ja mobiiliprofiililla (playwright.config.ts).
// Testit etsivät elementit roolin ja näkyvän tekstin perusteella (getByRole),
// kuten käyttäjä tai ruudunlukija ne näkee. Näin testit eivät hajoa, kun
// CSS-luokkia muutetaan, ja ne varmistavat samalla saavutettavuutta.

import { test, expect, type Page } from "@playwright/test";
import { site } from "../src/lib/site";
import { groupPackages } from "../src/lib/groups";
import { serviceCategories } from "../src/lib/services";
import AxeBuilder from "@axe-core/playwright";

// Avaa navigaation linkin oikealla tavalla laitteen mukaan:
// työpöydällä linkki näkyy suoraan, mobiilissa valikko pitää avata ensin.
async function clickNavLink(page: Page, isMobile: boolean, label: string) {
  const nav = page.getByRole("navigation", { name: "Päävalikko" });
  if (isMobile) {
    await nav.getByRole("button", { name: "Avaa valikko" }).click();
  }
  await nav.getByRole("link", { name: label, exact: true }).click();
}

test.describe("Etusivu", () => {
  test("latautuu ilman virheitä ja rikkinäisiä resursseja", async ({ page }) => {
    // Kerätään selaimen JavaScript-virheet ja epäonnistuneet pyynnöt omalta palvelimelta
    // (esim. puuttuva logo.svg palauttaisi 404). Ulkoiset osoitteet ohitetaan.
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(`JS-virhe: ${err.message}`));
    // Konsolivirheet: esim. hydraatiovirhe, jos esirenderöity HTML ja selaimen React eroavat
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`Konsoli: ${msg.text()}`);
    });
    page.on("response", (res) => {
      if (res.url().startsWith("http://localhost") && res.status() >= 400) {
        errors.push(`${res.status()} ${res.url()}`);
      }
    });

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Tahkon Amanda/);

    // Sivulla on täsmälleen yksi pääotsikko (h1), mikä on hyvä SEO- ja saavutettavuuskäytäntö
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

    // Tärkeimmät osiot löytyvät oikeassa järjestyksessä
    const ids = ["palvelut", "miksi-liikkua", "hengitys", "kalenteri", "hinnasto", "minusta", "instagram", "yhteystiedot"];
    for (const id of ids) await expect(page.locator(`#${id}`)).toBeAttached();
    const tops = await Promise.all(ids.map((id) => page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top)));
    expect([...tops].sort((a, b) => a - b)).toEqual(tops);

    // Puhelinnumero on klikattava tel:-linkki (alatunniste), yhteydenotto sähköpostilla (hero)
    await expect(page.locator(`a[href="${site.phoneHref}"]`).first()).toBeAttached();
    const contact = page.locator("#top").getByRole("link", { name: "Ota yhteyttä" });
    await expect(contact).toHaveAttribute("href", new RegExp(`^mailto:${site.email}\\?subject=`));
    await expect(page.locator("#hinnasto").getByRole("link", { name: /Pyydä tarjous/ })).toHaveAttribute("href", /^mailto:.*Tarjouspyynt/);

    await page.waitForLoadState("networkidle"); // Odotetaan, että kuvat ym. ovat latautuneet
    expect(errors).toEqual([]);
  });

  test("sivu ei vieritä vaakasuunnassa", async ({ page }) => {
    // Regressiotesti: karusellin sr-only-tekstit levensivät aiemmin sivua mobiilissa
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe("Responsiivisuus", () => {
  // Kapein yleinen puhelin (320 px) ja puhelin vaakatasossa (667 × 375).
  // test.use ei toimi describe-lohkon sisällä eri arvoilla, joten koko asetetaan sivulle itse.
  for (const path of ["/", "/tietosuoja/", "/tata-sivua-ei-ole"]) {
    test(`320 px: ei vaakavieritystä (${path})`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("puhelin vaakatasossa: otsikko ja päätoiminto näkyvät heti", async ({ page }) => {
    await page.setViewportSize({ width: 667, height: 375 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await expect(page.getByRole("link", { name: /Katso tulevat tunnit/ }).first()).toBeInViewport();
  });
});

test.describe("Yläpalkki hiirellä", () => {
  test("piilotettu palkki tulee esiin, kun hiiri viedään ruudun yläreunaan", async ({ page, isMobile }) => {
    test.skip(isMobile, "Kosketusnäytöillä ei ole hover-tilaa");
    await page.goto("/");
    const header = page.locator("header").first();
    // Vieritys alas piilottaa palkin
    await page.mouse.move(600, 500);
    await page.mouse.wheel(0, 1500);
    await expect(header).toHaveAttribute("data-hidden", "true");
    // Hiiri yläreunaan → palkki esiin
    await page.mouse.move(600, 10);
    await expect(header).toHaveAttribute("data-hidden", "false");
  });
});

test.describe("Saavutettavuus", () => {
  test("Siirry sisältöön -linkki tulee näkyviin Tab-näppäimellä ja vie sisältöön", async ({ page, isMobile }) => {
    test.skip(isMobile, "Ohituslinkki on näppäimistökäyttäjille");
    await page.goto("/");
    await page.keyboard.press("Tab"); // Ensimmäinen Tab: ohituslinkki
    const skip = page.getByRole("link", { name: "Siirry sisältöön" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport(); // Näkyy fokuksessa (ei enää sr-only)

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#sisalto$/);
    await expect(page.locator("main#sisalto")).toBeFocused();
  });

  test("vuoristoviiva näkyy kokonaan, kun kävijä on pyytänyt vähemmän liikettä", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const lines = page.locator(".tahko-line");
    await expect(lines).toHaveCount(5);
    // stroke-dashoffset 0 = viiva piirretty kokonaan heti, ei animaatiota
    for (const offset of await lines.evaluateAll((els) => els.map((el) => getComputedStyle(el).strokeDashoffset))) {
      expect(parseFloat(offset)).toBe(0);
    }
  });

  test("vuoristoviiva piirtyy vierityksen mukana", async ({ page }) => {
    await page.goto("/");
    const line = page.locator(".tahko-line").first();
    const offset = () => line.evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset));
    expect(await offset()).toBeGreaterThan(0.9); // Ruudun alapuolella: ei vielä piirretty
    await line.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, window.innerHeight / 3)); // Siluetti kohti ruudun keskiosaa
    await expect.poll(offset).toBeLessThan(0.5);
  });
});

test.describe("Hakukoneoptimointi", () => {
  test("robots.txt sallii indeksoinnin ja kertoo sivukartan osoitteen", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.status()).toBe(200);
    const text = await res.text();
    expect(text).toContain("Allow: /");
    expect(text).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
  });

  test("sitemap.xml listaa etusivun ja tietosivut", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const xml = await res.text();
    for (const path of ["/", ...site.legal.map((l) => l.href)]) {
      expect(xml).toContain(`${path}</loc>`);
    }
  });

  test("etusivulla on rakennetieto palvelualueineen ja jakokuva", async ({ page }) => {
    await page.goto("/");
    // LocalBusiness-rakennetieto: kelvollinen JSON, kaikki palvelualueet ja palvelut mukana
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const all = blocks.map((b) => JSON.parse(b));
    const data = all.find((d) => d["@type"] === "LocalBusiness");
    expect(data["@type"]).toBe("LocalBusiness");
    expect(data.areaServed.map((a: { name: string }) => a.name)).toEqual(site.areas);
    const services = data.hasOfferCatalog.itemListElement.flatMap((c: { itemListElement: unknown[] }) => c.itemListElement);
    // Palvelusivujen palvelut + Ryhmille-paketit
    expect(services).toHaveLength(serviceCategories.reduce((n, c) => n + c.services.length, 0) + groupPackages.length);

    // Jakokuva ja canonical täysinä osoitteina (entry-server.tsx: head())
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https?:\/\/.+opengraph-image/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https?:\/\/[^/]+\/?$/);
    // Sivusto (WebSite) viittaa yritykseen samalla tunnisteella
    expect(all.find((d) => d["@type"] === "WebSite")?.publisher["@id"]).toBe(data["@id"]);
    // Otsikossa ensin mitä ja missä, nimi lopussa; kuvauksessa kaikki neljä paikkakuntaa
    await expect(page).toHaveTitle(/^Liikunta ja hyvinvointi Tahko.*\| Tahkon Amanda$/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Tahkolla.*Siilinjärvellä.*Kuopiossa.*Rautavaaralla/);
  });

  test("sivun rakenne: kieli, yksi canonical, otsikkotasot järjestyksessä ja kuvilla alt", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "fi");
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    // Otsikkotasot eivät hyppää yli (h2 → h4 ilman h3:a): ruudunlukija ja hakukone ymmärtävät rakenteen
    const levels = await page.locator("h1, h2, h3, h4, h5, h6").evaluateAll((els) => els.map((el) => Number(el.tagName[1])));
    expect(levels[0]).toBe(1);
    for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1], `otsikko ${i}`).toBeLessThanOrEqual(1);
    // Jokaisella kuvalla on alt-määre (koristekuvalla tyhjä alt="")
    expect(await page.locator("img:not([alt])").count()).toBe(0);
  });

  test("ikonit ja manifest löytyvät (Googlen hakutuloksen ikoni: 48 px:n monikerta)", async ({ page, request }) => {
    await page.goto("/");
    const icons = await page.locator('link[rel="icon"]').evaluateAll((els) => els.map((el) => [el.getAttribute("sizes"), (el as HTMLLinkElement).href]));
    expect(icons.some(([sizes]) => Number(sizes?.split("x")[0]) % 48 === 0)).toBe(true);
    for (const [, href] of icons) expect((await request.get(href!)).status()).toBe(200);
    const manifest = await (await request.get(await page.locator('link[rel="manifest"]').evaluate((el) => (el as HTMLLinkElement).href))).json();
    expect(manifest.icons.length).toBeGreaterThan(0);
    expect(manifest.lang).toBe("fi");
  });

  test("tietosivujen otsikossa on sivun nimi ja yrityksen nimi", async ({ page }) => {
    await page.goto("/kayttoehdot");
    await expect(page).toHaveTitle("Käyttöehdot – Tahkon Amanda");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/kayttoehdot\/$/);
  });
});

test.describe("Miksi liikkua -galleria", () => {
  test("kuvakaruselli näyttää kuvat ja nuolet vierittävät", async ({ page, isMobile }) => {
    await page.goto("/#miksi-liikkua");
    const list = page.getByRole("list", { name: /Kuvia tunneilta/ });
    await expect(list).toBeVisible();
    // Kuvia useasta paikasta (lib/gallery.ts); tarkka määrä vaihtelee, kun kuvia lisätään
    expect(await list.getByRole("listitem").count()).toBeGreaterThanOrEqual(6);
    test.skip(isMobile, "Mobiilissa selataan pyyhkäisemällä, nuolet ovat piilossa");
    const before = await list.evaluate((el) => el.scrollLeft);
    await page.getByRole("button", { name: "Seuraavat kuvat" }).click();
    await expect.poll(() => list.evaluate((el) => el.scrollLeft)).toBeGreaterThan(before);
  });
});

test.describe("Kuvat", () => {
  test("jokainen srcset-kuvaversio löytyy (scripts/optimize-images.mjs)", async ({ page, request }) => {
    await page.goto("/");
    const urls = await page.evaluate(() =>
      [...document.querySelectorAll("img[srcset]")].flatMap((img) =>
        img.getAttribute("srcset")!.split(",").map((s) => s.trim().split(" ")[0]),
      ),
    );
    expect(urls.length).toBeGreaterThan(0);
    for (const url of new Set(urls)) {
      const res = await request.get(url);
      expect(res.status(), url).toBe(200);
      expect(res.headers()["content-type"]).toContain("image/webp");
    }
  });
});

// Kello pysäytetään sivun latauduttua: aika (rAF, performance.now, ajastimet) etenee vain
// page.clock.runFor-kutsuilla. Ilman pysäytystä oikea aika kuluisi kutsujen välissä koneen kuormasta
// riippuen, ja vaiheiden rajoja lähellä olevat tarkistukset epäonnistuisivat satunnaisesti.
async function startPausedClock(page: Page, path: string) {
  const t0 = new Date("2026-12-01T10:00:00+02:00");
  await page.clock.install({ time: t0 });
  await page.goto(path);
  await page.clock.pauseAt(new Date(t0.getTime() + 60_000));
}

test.describe("Hengähdä hetki", () => {
  test("ajastettu 4–7–8: teksti, laskuri ja kukka tahdissa, lopussa kutsu tunnille", async ({ page }) => {
    await startPausedClock(page, "/#hengitys");
    const section = page.locator("#hengitys");
    const p = () => section.evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue("--p")));
    const title = section.locator("[aria-live] p").first();

    await section.getByRole("button", { name: /Aloita harjoitus/ }).click();
    await page.clock.runFor(1000);
    await expect(title).toHaveText("Valmistaudu");

    // Valmistautuminen 3 s + sisään 2,5 s: kukka sulkeutumassa, laskuri 1–4 / 4
    await page.clock.runFor(4500);
    await expect(title).toHaveText("Hengitä sisään");
    await expect(section.getByText("/ 4")).toBeVisible();
    await expect(section.locator(".tabular-nums")).toHaveText(/^[1-4]$/);
    // Pidätys (3 + 4 + 3 s): nuppu kiinni
    await page.clock.runFor(4500);
    await expect(title).toHaveText("Pidätä");
    expect(await p()).toBeLessThan(0.2);
    // Uloshengityksen loppupuoli (3 + 4 + 7 + 6,5 s): kukka avautumassa
    await page.clock.runFor(10500);
    await expect(title).toHaveText("Hengitä ulos");
    expect(await p()).toBeGreaterThan(0.75);

    // Loput kierrokset (harjoitus kestää 79 s) ja pieni lisä viimeisen ruudun piirtoon
    // fastForward hyppää ajassa ajamatta jokaista animaatioruutua (nopea ja kevyt kuormitetullakin koneella);
    // ajastin laskee tilan kellosta, joten hyppy riittää. runFor piirtää lopputilan.
    await page.clock.fastForward(65_000);
    await page.clock.runFor(200);
    await expect(page.getByRole("link", { name: /Tule kokemaan koko tunti/ })).toBeVisible();
    await expect(section.getByRole("button", { name: "Uudelleen" })).toBeVisible();
  });

  test("Lopeta palauttaa alkutilaan ja kukan auki", async ({ page }) => {
    await startPausedClock(page, "/#hengitys");
    const section = page.locator("#hengitys");
    await section.getByRole("button", { name: /Aloita harjoitus/ }).click();
    await page.clock.runFor(8000);
    await section.getByRole("button", { name: "Lopeta" }).click();
    await page.clock.runFor(100); // Pysäytetyllä kellolla efektit (ajastimen siivous) ajetaan vasta, kun aika etenee
    await expect(section.getByRole("button", { name: /Aloita harjoitus/ })).toBeVisible();
    await expect.poll(() => section.evaluate((el) => getComputedStyle(el).getPropertyValue("--p").trim())).toBe("1");
  });

  test("vähennetty liike: harjoitus toimii, kukka pysyy paikallaan", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await startPausedClock(page, "/#hengitys");
    const section = page.locator("#hengitys");
    await section.getByRole("button", { name: /Aloita harjoitus/ }).click();
    await page.clock.runFor(10000);
    await expect(section.locator("[aria-live] p").first()).toHaveText("Pidätä");
    expect(await section.evaluate((el) => getComputedStyle(el).getPropertyValue("--p").trim())).toBe("1");
    await context.close();
  });
});

test.describe("Lootusmandala", () => {
  test("koriste ei peitä hinnastoa ja piiloutuu suurella kontrastilla", async ({ page }) => {
    await page.goto("/#hinnasto");
    const mandala = page.locator("#hinnasto .lotus-mandala").first();
    await expect(mandala).toHaveAttribute("aria-hidden", "true");
    // Hinnan päällä ei ole mitään: klikkaus osuu hintaan eikä koristeeseen
    const price = page.locator("#hinnasto dd").first();
    await price.scrollIntoViewIfNeeded();
    const box = (await price.boundingBox())!;
    // Osuma hintaan tai sen sisäosaan (hinta, "alk.", yksikkö), ei koristeeseen
    const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("dd")?.tagName, [box.x + box.width / 2, box.y + box.height / 2]);
    expect(hit).toBe("DD");
    // Windowsin suuri kontrasti: koriste pois
    await page.emulateMedia({ forcedColors: "active" });
    await expect(mandala).toBeHidden();
  });
});

test.describe("Kalenteri", () => {
  test("tunneilla on ilmoittautuminen, kalenteriin lisäys ja jako", async ({ page, request }) => {
    await page.goto("/#kalenteri");
    const items = page.locator("#kalenteri ol > li");
    expect(await items.count()).toBeGreaterThan(0);
    // Ensimmäinen tunti, johon voi ilmoittautua (Täynnä-tunneilla ei ole ilmoittautumislinkkiä)
    const first = items.filter({ has: page.getByRole("link", { name: /^Ilmoittaudu/ }) }).first();

    // Ei päättyneitä tunteja (selain suodattaa omalla kellollaan)
    const ends = await page.locator("#kalenteri time").evaluateAll((els) => els.map((el) => el.getAttribute("datetime")));
    for (const start of ends) expect(new Date(start!).getTime()).toBeGreaterThan(Date.now() - 4 * 3_600_000);

    // Ilmoittautuminen Amandan Forms-lomakkeella uudessa välilehdessä
    const signup = first.getByRole("link", { name: /^Ilmoittaudu/ });
    // Esitäytetty linkki (site.signupFormPrefill): tunnin nimi ja aika lomakkeen tuntivalintaan
    const title = (await first.locator("h4").textContent())!.trim();
    if (site.signupFormPrefill) {
      const href = (await signup.getAttribute("href"))!;
      expect(href.startsWith(site.signupFormPrefill.split("{tunti}")[0])).toBe(true);
      expect(decodeURIComponent(href)).toContain(title);
    } else {
      await expect(signup).toHaveAttribute("href", site.signupForm!);
    }
    await expect(signup).toHaveAttribute("target", "_blank");
    await expect(signup).toHaveAttribute("rel", /noopener/);

    // "+ Kalenteriin" avaa valikon; .ics-tiedosto on olemassa ja oikeaa muotoa
    await first.getByText("+ Kalenteriin").click();
    await expect(first.getByRole("link", { name: /Google-kalenteri/ })).toHaveAttribute("href", /calendar\.google\.com/);
    const ics = await first.getByRole("link", { name: /\.ics/ }).getAttribute("href");
    const res = await request.get(ics!);
    expect(res.status()).toBe(200);
    expect(await res.text()).toMatch(/^BEGIN:VCALENDAR\r\n[\s\S]*BEGIN:VEVENT/);

    await expect(first.getByRole("button", { name: /Jaa/ })).toBeVisible();

    // Peruutus: valmis sähköposti Amandalle, tunti ja aika aiheessa
    const cancel = first.getByRole("link", { name: /^Peru ilmoittautuminen/ });
    await expect(cancel).toHaveAttribute("href", new RegExp(`^mailto:${site.email}\\?subject=Peruutus`));
  });

  test("täysi tunti: Täynnä-merkintä, ei ilmoittautumislinkkiä", async ({ page }) => {
    await page.goto("/#kalenteri");
    const full = page.locator("#kalenteri ol > li").filter({ hasText: "Täynnä" });
    test.skip((await full.count()) === 0, "Kalenterissa ei ole täysiä tunteja");
    await expect(full.first().getByRole("link", { name: /^Ilmoittaudu/ })).toHaveCount(0);
  });

  test("tunnit viikoittain: kaksi viikkoa heti, Näytä seuraava viikko lisää yhden", async ({ page }) => {
    await page.goto("/#kalenteri");
    const weeks = page.locator("#kalenteri [data-week-index]");
    const total = await weeks.count();
    expect(total).toBeGreaterThan(0);
    await expect(weeks.first().getByRole("heading", { level: 3 })).toHaveText(/^Viikko \d+/);
    test.skip(total <= 2, "Kalenterissa on enintään kaksi viikkoa");
    await expect(weeks.filter({ visible: true })).toHaveCount(2);
    const more = page.getByRole("button", { name: /^Näytä viikko \d+/ });
    await more.click();
    await expect(weeks.filter({ visible: true })).toHaveCount(3);
    if (total === 3) await expect(more).toBeHidden();
  });

  test("jakolinkki piilossa olevan viikon tuntiin avaa viikot ja vierittää", async ({ page }) => {
    await page.goto("/");
    const ids = await page.locator("#kalenteri ol > li").evaluateAll((els) => els.map((el) => el.id));
    const hidden = await page.locator("#kalenteri .cal-extra li").count();
    test.skip(hidden === 0, "Kaikki tunnit ovat kahden ensimmäisen viikon aikana");
    await page.goto(`/#${ids.at(-1)}`);
    await expect(page.locator(`#${ids.at(-1)}`)).toBeInViewport();
  });

  test("hero nostaa seuraavan tunnin, joka löytyy kalenterista", async ({ page }) => {
    await page.goto("/");
    const next = page.locator("#top").getByRole("link", { name: /Seuraava tunti/ });
    await expect(next).toBeVisible();
    const href = await next.getAttribute("href");
    const id = href!.split("#")[1];
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  });
});

test.describe("Instagram", () => {
  test("karusellin nuolet vierittävät julkaisuja", async ({ page, isMobile }) => {
    test.skip(isMobile, "Mobiilissa selataan pyyhkäisemällä, nuolet ovat piilossa");
    await page.goto("/#instagram");
    const list = page.getByRole("list", { name: /Instagram-julkaisut/ });
    const prev = page.getByRole("button", { name: "Edelliset julkaisut" });
    const next = page.getByRole("button", { name: "Seuraavat julkaisut" });

    await expect(prev).toBeDisabled(); // Alussa ei voi mennä taaksepäin
    await next.click();
    await expect.poll(() => list.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await expect(prev).toBeEnabled();
  });
});

test.describe("Alatunniste ja tietosivut", () => {
  for (const item of site.legal) {
    test(`${item.label}: linkki alatunnisteessa ja sivu latautuu`, async ({ page }) => {
      await page.goto("/");
      const link = page.getByRole("navigation", { name: "Ehdot ja tietosuoja" }).getByRole("link", { name: item.label });
      await expect(link).toHaveAttribute("href", item.href);

      const response = await page.goto(item.href);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1, name: item.label === "Tietosuoja" ? "Tietosuojaseloste" : item.label })).toBeVisible();
    });
  }
});

test.describe("Navigaatio", () => {
  test("Hinnasto-linkki vierittää hinnastoon", async ({ page, isMobile }) => {
    await page.goto("/");
    await clickNavLink(page, isMobile, "Hinnasto");
    await expect(page).toHaveURL(/#hinnasto$/);
    await expect(page.locator("#hinnasto")).toBeInViewport();
  });

  test("Yhteystiedot-linkki vierittää alatunnisteen yhteystietoihin", async ({ page, isMobile }) => {
    await page.goto("/");
    await clickNavLink(page, isMobile, "Yhteystiedot");
    await expect(page).toHaveURL(/#yhteystiedot$/);
    await expect(page.locator("#yhteystiedot")).toBeInViewport();
  });

  test("Hyvinvointi-linkki avaa Hyvinvointi-sivun", async ({ page, isMobile }) => {
    await page.goto("/");
    await clickNavLink(page, isMobile, "Hyvinvointi");
    await expect(page).toHaveURL(/\/hyvinvointi\/$/);
    await expect(page.getByRole("heading", { level: 1, name: "Rentoutus, jooga ja venyttely" })).toBeVisible();
  });

  test("alavalikon palvelulinkki vie oikeaan palveluun", async ({ page, isMobile }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Päävalikko" });
    if (isMobile) {
      // Mobiili: valikko auki → Liikunnan nuoli → palvelulista
      await nav.getByRole("button", { name: "Avaa valikko" }).click();
      await nav.getByRole("button", { name: "Liikunta: näytä palvelut" }).click();
    } else {
      // Työpöytä: alavalikko aukeaa, kun hiiri viedään Liikunta-kohdan päälle
      await nav.getByRole("link", { name: "Liikunta", exact: true }).hover();
    }
    await nav.getByRole("link", { name: "Vesijumppa" }).click();
    await expect(page).toHaveURL(/\/liikunta\/#vesijumppa$/);
    await expect(page.locator("#vesijumppa")).toBeInViewport();
  });

  test("yläpalkki piiloutuu alas vieritettäessä ja palaa ylös vieritettäessä", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header").first();
    await expect(header).toHaveAttribute("data-scrolled", "false");

    // Hiiren rulla vierittää kuten käyttäjä (window.scrollTo ei vastaisi oikeaa käyttöä)
    await page.mouse.move(200, 400);
    await page.mouse.wheel(0, 1500);
    await expect(header).toHaveAttribute("data-hidden", "true");
    await expect(header).toHaveAttribute("data-scrolled", "true");
    await expect(header).not.toBeInViewport();

    await page.mouse.wheel(0, -300);
    await expect(header).toHaveAttribute("data-hidden", "false");
    await expect(header).toBeInViewport();
  });

  test("valikon linkki toimii myös toiselta sivulta", async ({ page, isMobile }) => {
    // Linkit ovat muotoa /#hinnasto, joten ne vievät tietosuojasivulta takaisin etusivulle
    await page.goto("/tietosuoja");
    await clickNavLink(page, isMobile, "Hinnasto");
    await expect(page).toHaveURL(/\/#hinnasto$/);
    await expect(page.locator("#hinnasto")).toBeInViewport();
  });

  test("mobiilivalikko aukeaa, sulkeutuu Esc-näppäimellä ja linkin klikkauksesta", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Hampurilaisvalikko on vain mobiilissa");
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Avaa valikko" });
    const menu = page.locator("#mobiilivalikko");

    await menuButton.click();
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Sulje valikko" })).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();

    // Valikon lopussa korostettu toimintakehote (painike, ei tavallinen rivi)
    await menuButton.click();
    await expect(menu.getByRole("link", { name: "Ilmoittaudu tunnille" })).toHaveAttribute("href", /#kalenteri$/);
    await page.keyboard.press("Escape");

    await menuButton.click();
    await menu.getByRole("link", { name: "Minusta" }).click();
    await expect(menu).toBeHidden();
    await expect(page.locator("#minusta")).toBeInViewport();
  });
});

test.describe("Palvelut", () => {
  test("etusivulla on palvelukortit ja Ryhmille-kortti, jotka vievät omille sivuilleen", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator("#palvelut").getByRole("link");
    await expect(cards).toHaveCount(serviceCategories.length + 1);
    await expect(cards.last()).toHaveAttribute("href", /\/ryhmille\/$/);
    for (const [i, cat] of serviceCategories.entries()) {
      await expect(cards.nth(i)).toHaveAttribute("href", new RegExp(`${cat.path}$`));
      await expect(cards.nth(i).getByRole("heading", { level: 3, name: cat.label })).toBeVisible();
    }
  });

  test("jokainen palvelu näkyy omalla sivullaan kuvauksineen", async ({ page }) => {
    // Odotetut nimet ja kuvaukset luetaan datasta, jotta testi ei hajoa, kun palveluita lisätään
    for (const cat of serviceCategories) {
      await page.goto(cat.path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(cat.heading);
      for (const s of cat.services) {
        await expect(page.getByRole("heading", { level: 3, name: s.title, exact: true })).toBeVisible();
        for (const text of s.description ? [s.description] : (s.variants ?? []).map((v) => v.text)) {
          await expect(page.getByText(text)).toBeVisible();
        }
      }
    }
  });

  test("liikuntatunnit on jaettu kevyempiin ja tehokkaampiin", async ({ page }) => {
    await page.goto("/liikunta/");
    for (const name of ["Kevyemmät", "Tehokkaammat"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    const kevyet = page.getByRole("region", { name: "Kevyemmät" });
    await expect(kevyet.getByRole("heading", { level: 3, name: "Vesijumppa" })).toBeVisible();
    await expect(kevyet.getByRole("heading", { level: 3, name: "HIIT" })).toHaveCount(0);
  });

  test("palvelun linkki (/liikunta/#vesijumppa) vie suoraan palvelun kohdalle", async ({ page }) => {
    await page.goto("/liikunta/#vesijumppa");
    await expect(page.locator("#vesijumppa")).toBeInViewport();
  });

  test("valmennussivulla on ajanvaraus sähköpostilla ja aloituksen vaiheet", async ({ page }) => {
    await page.goto("/valmennus/");
    await expect(page.getByRole("link", { name: "Varaa tutustumisaika" })).toHaveAttribute("href", /^mailto:/);
    await expect(page.getByRole("heading", { level: 2, name: "Näin aloitetaan" })).toBeVisible();
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((t) => t.includes('"BreadcrumbList"'))).toBe(true);
  });
});

test.describe("Virhesivut", () => {
  test("olematon osoite palauttaa tilakoodin 404 ja oman 404-sivun", async ({ page }) => {
    const response = await page.goto("/tata-sivua-ei-ole");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Taisit eksyä polulta" })).toBeVisible();

    // Yhteydenotto sähköpostilla (ei puhelua), ja pikalinkit vievät etusivun osioihin
    await expect(page.locator("main").getByRole("link", { name: /@/ })).toHaveAttribute("href", /^mailto:/);
    // Lähetä viesti: valmis viestipohja, jossa on mukana osoite, jota kävijä yritti avata
    const viesti = page.locator("main").getByRole("link", { name: "Lähetä viesti" });
    await expect(viesti).toHaveAttribute("href", /^mailto:.*subject=Sivua%20ei%20l%C3%B6ytynyt/);
    await expect(viesti).toHaveAttribute("href", /tata-sivua-ei-ole/);
    await expect(page.getByRole("navigation", { name: "Pikalinkit" }).getByRole("link")).toHaveCount(3);

    // Hakukoneet eivät saa indeksoida 404-sivua
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

    // Etusivulle-painike vie takaisin etusivulle
    await page.getByRole("link", { name: "Etusivulle" }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe("Minusta ja Ryhmille", () => {
  test("Minusta-karuselli vaihtaa kuvan nuolella ja pisteellä", async ({ page }) => {
    await page.goto("/#minusta");
    const carousel = page.getByRole("region", { name: "Kuvia Amandasta" });
    const dots = carousel.getByRole("button", { name: /Näytä kuva/ });
    await expect(dots).toHaveCount(3);
    await expect(dots.first()).toHaveAttribute("aria-current", "true");
    await carousel.getByRole("button", { name: "Seuraava kuva" }).click();
    await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
    await dots.nth(2).click();
    await expect(carousel.getByRole("button", { name: "Seuraava kuva" })).toBeDisabled();
    await expect(page.getByRole("list", { name: "Koulutukset" }).getByRole("listitem")).toHaveCount(7);
  });

  test("Palvelut-osiossa on Ryhmille-kortti", async ({ page }) => {
    await page.goto("/#palvelut");
    const cards = page.locator("#palvelut > div > ul > li");
    await expect(cards).toHaveCount(4);
    await page.locator("#palvelut").getByRole("link", { name: /Ryhmille/ }).click();
    await expect(page).toHaveURL(/\/ryhmille\/$/);
  });

  test("Ryhmille löytyy päävalikosta ja sivulla on tarjouspyyntö", async ({ page, isMobile }) => {
    await page.goto("/");
    await clickNavLink(page, isMobile, "Ryhmille");
    await expect(page).toHaveURL(/\/ryhmille\/$/);
    await expect(page.getByRole("heading", { level: 1, name: "Yrityksille ja ryhmille" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Pyydä tarjous", exact: true })).toHaveAttribute("href", /^mailto:/);
    // Paketit kortteina, jokaisella oma tarjouspyyntö paketin nimellä
    for (const name of ["Kokouspäivän Reset", "Tahkon Aistipolku", "Työhyvinvointistartti"]) {
      await expect(page.getByRole("heading", { level: 3, name })).toBeVisible();
    }
    await expect(page.locator("#tahkon-aistipolku").getByRole("link", { name: /Pyydä tarjous/ })).toHaveAttribute("href", /Tahkon%20Aistipolku/);
    // Skumppajooga on Hyvinvointi-sivulla, Ryhmille-sivulta linkki sinne
    await page.getByRole("link", { name: "Katso Skumppajooga" }).click();
    await expect(page).toHaveURL(/\/hyvinvointi\/#skumppajooga$/);
    await expect(page.locator("#skumppajooga").getByRole("link", { name: /Kysy tarjous/ })).toHaveAttribute("href", /Skumppajooga/);
  });
});

// Automaattinen saavutettavuustarkistus (axe-core) kaikille sivuille: WCAG 2.0–2.2 A ja AA.
// Saavutettavuusseloste lupaa tämän testauksen, joten testi pitää myös lupauksen totena.
// Vähennetty liike: vierityspaljastuksen häivytys ei vääristä kontrastimittausta kesken animaation.
test.describe("Saavutettavuus (axe-core)", () => {
  for (const path of ["/", "/liikunta/", "/hyvinvointi/", "/valmennus/", "/ryhmille/", "/kayttoehdot/", "/tietosuoja/", "/evasteet/", "/saavutettavuus/", "/olematon-sivu"]) {
    test(`ei WCAG-virheitä: ${path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const summary = result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
      expect(summary).toEqual([]);
    });
  }
});
