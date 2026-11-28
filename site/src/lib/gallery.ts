// gallery.ts: Miksi liikkua -osion kuvagalleria (karuselli).
//
// Kuvat vuorottelevat liikkeen ja levon välillä, kuten osion viesti: "tunneillani hikoillaan,
// mutta myös pysähdytään". Kuvatekstit kuvaavat kuvaa, eivät ole keksittyjä asiakaskokemuksia.
// Karuselli on sama komponentti kuin Instagram-osiossa, joten muoto on InstagramPost.
//
// Uusi kuva: lisää se ensin lib/photos.ts:ään ja sitten riviksi tähän.

import { photos } from "./photos";
import type { InstagramPost } from "./instagram";

const items = [
  { photo: photos.aanimaljatJarvi, caption: "Rentoutus järven rannalla." },
  { photo: photos.uimahalli, caption: "Vesijumppa: nivelille ystävällistä liikettä." },
  { photo: photos.saliJoogamatot, caption: "Matot valmiina: tunti alkaa pian." },
  { photo: photos.sekuntikello, caption: "Kenttätreeni järven rannalla." },
  { photo: photos.aanimaljatPeilisali, caption: "Äänimaljarentoutus: sinä lepäät, minä soitan." },
  { photo: photos.uimahalliKelluke, caption: "Altaassa on hauskaa." },
  { photo: photos.kahvakuulat, caption: "Personal training: ohjelma juuri sinulle." },
  { photo: photos.kynttilatSali, caption: "Rauhoittumishetki kynttilänvalossa." },
  { photo: photos.joogablokit, caption: "Yin jooga ja syvävenyttely: blokit tukevat asentoja." },
  { photo: photos.aanimaljatMaisemaseina, caption: "Äänimaljat ja tunturimaisema." },
];

export const galleryPosts: InstagramPost[] = items.map((item, i) => ({
  id: `g${i + 1}`,
  photo: item.photo,
  caption: item.caption,
  timestamp: null,
  permalink: null,
  kind: "image",
}));
