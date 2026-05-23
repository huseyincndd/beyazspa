import { SITE, SITE_IMAGE } from "./site-config";

/** Google / Yandex için hedef anahtar kelimeler */
export const SEO_KEYWORDS = [
  "Uşak masaj",
  "Uşak spa",
  "Uşak masaj salonu",
  "Uşak spa merkezi",
  "Uşak masaj merkezi",
  "Beyaz Spa",
  "Beyaz Spa Uşak",
  "Uşak hamam",
  "Uşak sauna",
  "Uşak wellness",
  "Uşak masaj randevu",
  "Uşak'ta masaj",
  "Uşak klasik masaj",
  "Uşak çift masajı",
  "Uşak hamam masaj",
  "masaj salonu Uşak",
  "spa merkezi Uşak",
  "en iyi masaj salonu Uşak",
  "Uşak merkez masaj",
] as const;

export const SEO = {
  siteName: SITE.name,
  title: "Beyaz Spa | Uşak Masaj Salonu & Spa Merkezi — Randevu",
  titleShort: "Beyaz Spa Uşak Masaj Salonu",
  description:
    "Uşak masaj salonu Beyaz Spa: klasik masaj, hamam, kese, sauna ve spa hizmetleri. Uşak merkezde profesyonel terapistler, hijyenik ortam. WhatsApp veya telefonla hemen randevu alın.",
  ogDescription:
    "Uşak'ın masaj ve spa merkezi Beyaz Spa. Klasik masaj, hamam, sauna — Uşak merkez, randevu için arayın.",
  locale: "tr_TR",
  geo: {
    region: "TR-64",
    placename: "Uşak",
    position: "38.6742;29.4058",
    icbm: "38.6742, 29.4058",
  },
  canonical: SITE.url,
  image: SITE_IMAGE,
  imageAlt: "Uşak Beyaz Spa masaj salonu ve spa merkezi",
} as const;

/** Schema.org hizmet listesi */
export const SEO_SERVICES = [
  { name: "Klasik Masaj", description: "Uşak Beyaz Spa klasik ve rahatlatıcı masaj seansı" },
  { name: "Spor Masajı", description: "Uşak'ta spor masajı ve kas gevşetme uygulaması" },
  { name: "Çift Masajı", description: "Uşak spa merkezinde çiftlere özel masaj odası" },
  { name: "Hamam ve Kese", description: "Uşak hamam, kese ve köpük uygulaması" },
  { name: "Sauna", description: "Uşak sauna ve buhar odası kullanımı" },
  { name: "Hamam & Masaj Paketi", description: "Uşak'ta hamam, kese ve masaj kombinasyonu" },
] as const;
