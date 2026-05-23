/** Site geneli — iletişim ve SEO bilgileri (Vercel: NEXT_PUBLIC_SITE_URL) */
export const SITE_IMAGE =
  "https://www.spafoni.com/upload/İSTANBUL_EN_İYİ_10_SPA_MERKEZİ_-1200x800.png";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://beyazspa.com";

export const SITE = {
  name: "Beyaz Spa",
  legalName: "Beyaz Spa Masaj ve Wellness Merkezi",
  tagline: "Uşak Masaj Salonu ve Spa Merkezi",
  phone: "905320000000",
  phoneDisplay: "0532 000 00 00",
  email: "info@beyazspa.com",
  address: "Uşak Merkez, Uşak",
  streetAddress: "Uşak Merkez",
  postalCode: "64000",
  city: "Uşak",
  region: "Uşak",
  country: "TR",
  countryName: "Türkiye",
  latitude: 38.6742,
  longitude: 29.4058,
  googleMapsQuery: "Uşak+masaj+salonu+Beyaz+Spa",
  whatsappMessage:
    "Merhaba, Uşak Beyaz Spa için masaj randevusu oluşturmak istiyorum.",
  hours: [
    { days: "Pazartesi – Cumartesi", time: "10:00 – 22:00" },
    { days: "Pazar", time: "11:00 – 20:00" },
  ],
  url: siteUrl,
  /** Sosyal medya eklenince buraya URL yazın */
  sameAs: [] as string[],
} as const;
