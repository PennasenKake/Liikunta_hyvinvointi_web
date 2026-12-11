// Header.tsx: sivun yläpalkki (logo ja navigaatio).
// Staattinen rakenne. Tilaa ja tapahtumia tarvitsevat osat ovat omissa komponenteissaan:
//   HeaderShell  – pieneneminen ja piiloutuminen vieritettäessä
//   NavDropdown  – työpöydän alavalikot (Liikunta, Hyvinvointi, Valmennus)
//   MobileMenu   – hampurilaisvalikko pienille näytöille
//
// Värit myötäilevät logoa: liukuväri logon tummasta sinisestä (royal)
// brändin violettiin (accent). Teksti on valkoista, kontrasti 8.5–9.6:1 (WCAG AAA).

import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { site } from "@/lib/site";
import { levels, serviceCategories, serviceHrefFor } from "@/lib/services";
import { groupPackages } from "@/lib/groups";
import HeaderShell from "./HeaderShell";
import NavDropdown from "./NavDropdown";
import MobileMenu, { type MenuItem } from "./MobileMenu";
import { withBase } from "@/lib/paths";

// Näkyvä fokusrengas näppäimistökäyttäjille. Selaimen oletusrengas on sininen,
// joten se ei erottuisi sinisestä taustasta: käytetään valkoista.
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

// Valikon rakenne: site.ts:n linkit, joista palvelusivut (Liikunta, Hyvinvointi, Valmennus)
// saavat alavalikoksi palvelunsa (services.ts) ja Ryhmille pakettinsa (groups.ts). Uusi palvelu ilmestyy alavalikkoon automaattisesti.
// Liikunnan tunnit ryhmitellään tasoittain (Kevyemmät, Tehokkaammat).
const menu: MenuItem[] = site.nav.map((item) => {
  // Ryhmille: alavalikkona paketit (groups.ts) omine kuvakkeineen
  if (item.href === "/ryhmille/") {
    return {
      ...item,
      children: groupPackages.map((g) => ({ label: g.title, href: `/ryhmille/#${g.id}`, icon: g.icon })),
    };
  }
  const category = serviceCategories.find((c) => item.href === c.path);
  if (!category) return item;
  const order = Object.keys(levels);
  const services = [...category.services].sort(
    (a, b) => order.indexOf(a.level ?? "") - order.indexOf(b.level ?? ""),
  );
  return {
    ...item,
    children: services.map((s) => ({
      label: s.title,
      href: serviceHrefFor(category, s),
      icon: s.icon,
      group: s.level ? levels[s.level].label : undefined,
    })),
  };
});

export default function Header() {
  return (
    <HeaderShell>
      {/* Korkeus pienenee vieritettäessä: 84 → 64 px mobiilissa, 104 → 72 px työpöydällä.
          group-data-[scrolled=true]/header: HeaderShell asettaa data-scrolled-attribuutin. */}
      <nav
        aria-label="Päävalikko"
        className="mx-auto flex h-21 max-w-7xl items-center justify-between gap-4 px-4 transition-[height] duration-300 motion-reduce:transition-none group-data-[scrolled=true]/header:h-16 sm:px-6 lg:h-26 lg:group-data-[scrolled=true]/header:h-18 short:h-16 lg:short:h-16"
      >
        {/* Logo ja nimi linkkinä etusivulle. href="/" toimii kaikilta sivuilta (myös 404). */}
        <Link href="/" className={`flex min-w-0 items-center gap-3 rounded-full sm:gap-4 ${focusRing}`}>
          {/* Täysi logo teksteineen: 64 px mobiilissa, 80 px työpöydällä, vierittäessä pienempi.
              ring-[3px] ring-white: valkoinen rengas erottaa logon sinisestä palkista.
              SVG on vektori, joten se skaalautuu terävänä kaikkiin kokoihin. */}
          <Image
            src={withBase("/logo.svg")}
            alt="" // Tyhjä alt, koska vieressä on nimi tekstinä: ruudunlukija ei lue samaa kahdesti
            width={80}
            height={80}
            priority
            className="size-16 shrink-0 rounded-full shadow-[0_4px_14px_rgba(20,10,60,0.45)] ring-[3px] ring-white transition-[width,height] duration-300 motion-reduce:transition-none group-data-[scrolled=true]/header:size-12 lg:size-20 lg:group-data-[scrolled=true]/header:size-14 short:size-12 lg:short:size-12"
          />
          {/* min-w-0: teksti saa kutistua, jottei palkki vuoda yli kapealla näytöllä */}
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="whitespace-nowrap font-serif text-2xl font-bold max-[359px]:text-xl lg:text-[28px]">{site.name}</span>
            {/* Tagline piiloon alle 360 px näytöillä, jotta nimi ja valikkopainike mahtuvat */}
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-sky max-[359px]:hidden short:hidden">
              {site.tagline}
            </span>
          </span>
        </Link>

        {/* Työpöytänavigaatio: näkyvissä xl-leveydestä (1280 px). Kolme palvelusivua alavalikkoineen ei
            mahdu kapeammalle logon viereen, joten 1024–1279 px käyttää mobiilivalikkoa.
            Palkki on sivun sisältöä leveämpi (max-w-7xl), jotta myös Ryhmille mahtuu riville. */}
        <ul className="hidden items-center gap-5 font-medium xl:flex">
          {menu.map((item) =>
            item.children ? (
              <NavDropdown
                key={item.href}
                label={item.label}
                href={item.href}
                items={item.children}
                focusRing={focusRing}
              />
            ) : (
              <li key={item.href}>
                {/* Hover: alleviivaus värimuutoksen sijaan, koska valkoinen on jo vaalein sävy */}
                <a
                  href={withBase(item.href)}
                  className={`inline-flex min-h-11 items-center rounded-sm underline-offset-8 transition hover:underline ${focusRing}`}
                >
                  {item.label}
                </a>
              </li>
            ),
          )}
          <li>
            {/* Toimintakehote käänteisenä: valkoinen painike violetilla tekstillä (kontrasti 9.6:1) */}
            <a
              href={withBase(site.contact.href)}
              className={`whitespace-nowrap rounded-md bg-white px-4 py-3 font-semibold text-accent transition hover:bg-lilac xl:px-5 ${focusRing}`}
            >
              {site.contact.label}
            </a>
          </li>
        </ul>

        {/* Mobiilivalikko näkyy vain alle xl-leveydellä (komponentti piilottaa itsensä) */}
        <MobileMenu items={menu} cta={site.contact} />
      </nav>
    </HeaderShell>
  );
}
