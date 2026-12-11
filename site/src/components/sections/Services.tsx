// Services.tsx: etusivun Palvelut-osio: neljä korttia, jotka vievät omille sivuilleen
// (Liikunta, Hyvinvointi, Valmennus ja Ryhmille). Kolmen ensimmäisen tekstit tulevat services.ts:stä,
// Ryhmille-kortin tiedot ovat tässä tiedostossa (sivulla ei ole services.ts:n palvelulistaa).
//
// Kortit pitävät etusivun lyhyenä: yksityiskohdat, tasojako ja "Sopii"-tekstit ovat omilla sivuillaan
// (pages/palvelusivu.tsx), joissa Amandan teksteille ja kuville on tilaa.
// Koko kortti on yksi linkki, joten kosketusalue on suuri ja näppäimistöllä yksi Tab-pysähdys.

import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { photos, type Photo } from "@/lib/photos";
import { serviceCategories, type ServiceCategory } from "@/lib/services";
import { groupPackages } from "@/lib/groups";

// Osan ilme: sama värikoodi etusivun kortissa, palvelusivulla ja "Tutustu myös" -korteissa.
// photo = palvelusivun yläosan kuva, card = korttien kuva (vaakarajaus, vähintään 1200 px tarkka).
// hero/line = palvelusivun yläosan tausta ja sitä vastaava vuoristosiluetin väri (TahkoLine).
// Kuvat Amandan toiveen mukaan eri paikoista: uimahalli, järvi ja InBody (28.11.2026).
export const categoryStyles: Record<
  ServiceCategory["id"],
  { box: string; hero: string; line: "lilac-soft" | "sky" | "sand"; icon: string; chip: string; link: string; photo: Photo; card: Photo }
> = {
  liikunta: {
    box: "bg-lilac-soft", hero: "bg-lilac-soft", line: "lilac-soft",
    icon: "bg-lilac text-accent", chip: "bg-lilac text-accent", link: "text-accent",
    photo: photos.vesijumppaPainot, card: photos.allasPainot,
  },
  hyvinvointi: {
    box: "bg-sky-soft", hero: "bg-sky", line: "sky",
    icon: "bg-sky text-sky-ink", chip: "bg-sky text-sky-ink", link: "text-sky-ink",
    photo: photos.aanimaljatJarvi, card: photos.aanimaljatMatto,
  },
  valmennus: {
    box: "bg-sand", hero: "bg-sand", line: "sand",
    icon: "bg-sand text-accent", chip: "bg-sand text-accent", link: "text-accent",
    photo: photos.inbodyRaportti, card: photos.sekuntikello,
  },
};

// Kortin tiedot yhtenäisessä muodossa: palvelukategoriat + Ryhmille
type Card = { id: string; path: string; label: string; text: string; preview: string; link: string; box: string; linkTone: string; photo: Photo };

const cards: Card[] = [
  ...serviceCategories.map((cat) => {
    const style = categoryStyles[cat.id];
    // Kortin palvelulista: neljä ensimmäistä, loput "…"-merkillä
    const names = cat.services.map((s) => s.title);
    const preview = names.length > 4 ? `${names.slice(0, 4).join(", ")}…` : names.join(", ");
    return { id: cat.id, path: cat.path, label: cat.label, text: cat.card, preview, link: cat.cardLink, box: style.box, linkTone: style.link, photo: style.card };
  }),
  {
    id: "ryhmille",
    path: "/ryhmille/",
    label: "Ryhmille",
    text: "Taukoliikuntaa, rentoutusta ja hyvinvointiluentoja yrityksille, yhdistyksille ja porukoille.",
    preview: groupPackages.map((g) => g.title).join(", "),
    link: "Yrityksille ja ryhmille",
    // Liukuväri violetista siniseen: yhdistää muiden korttien sävyt (oma tausta ilman uutta väriä)
    box: "bg-linear-to-br from-lilac to-sky",
    linkTone: "text-accent",
    photo: photos.amandaKentta,
  },
];

export default function Services() {
  return (
    <section id="palvelut" aria-labelledby="palvelut-otsikko" className="bg-white px-6 pb-24 pt-24">
      <div className="mx-auto max-w-6xl">
        <h2 id="palvelut-otsikko" data-reveal className="mb-2.5 font-serif text-[clamp(2.5rem,6vw,3.5rem)] font-semibold leading-tight">
          Palvelut
        </h2>
        <p className="mb-10 max-w-md text-[17px] leading-relaxed text-muted">
          Tunteja eri kuntotasoille. Kysy rohkeasti, jos et tiedä mistä aloittaa.
        </p>

        {/* Puhelimessa kortit allekkain (kuva ylhäällä). Tabletilla vaakakortit allekkain (kuva vasemmalla),
            työpöydällä vaakakortit kahdessa sarakkeessa (2 × 2). Neljä kapeaa pystykorttia rinnakkain
            rivittäisi pitkät nimet ja tekstit hankalasti. */}
        <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {cards.map((c) => (
            <li key={c.id} id={c.id} data-reveal className="scroll-mt-28">
              <Link
                href={c.path}
                className={`group flex h-full flex-col overflow-hidden rounded-3xl transition sm:flex-row hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(34,29,74,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none ${c.box}`}
              >
                {/* Kuva: zoomaa hieman hoverissa (ei vähennetyn liikkeen tilassa) */}
                <span className="relative block shrink-0 overflow-hidden bg-white/50 sm:w-2/5">
                  <Image
                    src={c.photo.src}
                    srcSet={c.photo.srcSet}
                    sizes="(min-width: 1024px) 230px, (min-width: 640px) 40vw, 100vw"
                    alt=""
                    width={c.photo.width}
                    height={c.photo.height}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none sm:absolute sm:inset-0 sm:aspect-auto sm:h-full"
                  />
                </span>
                <span className="flex grow flex-col gap-3 p-7 lg:p-8">
                  <h3 className="font-serif text-[40px] font-bold leading-none">{c.label}</h3>
                  <span className="text-[17px] leading-relaxed text-ink-soft">{c.text}</span>
                  <span className="text-[15px] text-muted">{c.preview}</span>
                  <span className={`mt-auto pt-2 font-semibold ${c.linkTone}`}>
                    {c.link}{" "}
                    <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1 motion-reduce:transition-none">
                      →
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
