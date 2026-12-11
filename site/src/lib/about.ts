// about.ts: Minusta-osion sisältö (Amandan oma esittely 11.12.2026).
// Kuvat näytetään karusellina (components/sections/AboutPhotos.tsx) järjestyksessä:
// ensimmäinen kuva näkyy heti, muut selataan nuolilla, pisteillä tai pyyhkäisemällä.

import { photos } from "./photos";

export const about = {
  heading: "Moikka kaikille!",
  paragraphs: [
    "Olen Amanda Laakkonen, liikunta-alan ammattilainen, äiti ja aktiivinen liikunnan harrastaja. Rakkaus liikuntaan syntyi jo lapsena. Haaveilin 5‑vuotiaana ammattitanssijan urasta, ja myöhemmin haaveammatiksi muotoutui liikunnanopettaja. Olen aina harrastanut liikuntaa monipuolisesti, ja luontosuhde on ollut minulle erittäin tärkeä. Jo pienenä liikuin paljon luonnossa ja harrastin tanssia, jalkapalloa, uintia ja oikeastaan mitä tahansa, mitä milloinkin oli tarjolla. Tanssia olen harrastanut SM-tasolle asti.",
    "Lukion jälkeen lähdin Pajulahden urheiluopistoon, josta valmistuin vuonna 2017 liikuntaneuvojaksi ja personal traineriksi. Sen jälkeen olen opiskellut lukuisia lyhyempiä ja pidempiä kursseja ja koulutuksia liikuntaan ja hyvinvointiin liittyen.",
    "Ohjaajana pyrin huomioimaan asiakkaat yksilöinä ja tarjoamaan kokonaisvaltaista hyvinvointia sekä liikunnan iloa. Minulle on tärkeintä, että asiakkaalla on tunnin jälkeen hyvä ja tasapainoinen olo. Tunneillani keskitytään oikeaan tekniikkaan ja hengitykseen, mutta myös oman kehon kuunteluun. Tärkeintä ei ole suorittaminen, vaan se, että pääsee hetkeksi irtautumaan arjen kiireestä ja stressistä ja saa aikaa itselleen.",
    "Palveluni voidaan toteuttaa yksilöille, pareille, ryhmille, perheille, yrityksille ja erilaisiin tapahtumiin. Kunto- tai taitotasolla ei ole tunneillani väliä. Olen ohjannut kaikenikäisiä vauvoista ja perheistä aina eläkeläisiin ja palvelukotien asukkaisiin.",
  ],
  closing: "Anna kehollesi liikettä, mielellesi rauhaa ja päivällesi uutta energiaa.",
  signature: "Amanda",

  certifications: [
    "Liikuntaneuvoja",
    "Personal trainer",
    "Äitiysliikuntavalmentaja",
    "Äänimaljakoulutus (perustaso)",
    "Äänimaljakoulutus (jatkotaso)",
    "Yin jooga -ohjaaja",
    "Pilatesohjaaja",
  ],

  // Karusellin kuvat. Paras ensin: se näkyy heti ja hakukoneet/somejaot poimivat sen.
  photos: [photos.amandaRinne, photos.amandaTalvi, photos.amandaRanta, photos.amandaKentta, photos.amandaSali],
};
