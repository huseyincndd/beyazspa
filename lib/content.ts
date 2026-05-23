import { SPA_IMAGES } from "./spa-images";

export const facilities = [
  {
    title: "Masaj Uygulamaları",
    tag: "Terapi",
    image: SPA_IMAGES.facilities.masaj,
    text: "Uşak Beyaz Spa'da deneyimli terapistlerimizle klasik, spor ve rahatlatıcı masaj seçenekleri.",
    highlights: ["Klasik & spor masaj", "Özel masaj odası", "50–60 dk seans"],
  },
  {
    title: "Hamam & Sauna",
    tag: "Wellness",
    image: SPA_IMAGES.facilities.hamam,
    text: "Uşak spa merkezimizde geleneksel hamam, kese ve sauna ile arının, rahatlayın.",
    highlights: ["Türk hamamı", "Kese & köpük", "Sauna kullanımı"],
  },
] as const;

export const experiences = [
  {
    title: "Klasik Masaj",
    subtitle: "Uşak'ta günlük stresinize ara",
    image: SPA_IMAGES.packages.klasik,
    features: ["50–60 dk seans", "Profesyonel terapist", "Hijyenik ve sakin ortam"],
    badge: "Popüler",
  },
  {
    title: "Çift Masajı",
    subtitle: "Uşak spa'da birlikte rahatlayın",
    image: SPA_IMAGES.packages.cift,
    features: ["İki kişilik seans", "Özel masaj odası", "Randevu ile"],
    badge: "Çiftlere özel",
  },
  {
    title: "Hamam & Masaj",
    subtitle: "Tam gün arınma deneyimi",
    image: SPA_IMAGES.packages.hamamMasaj,
    features: ["Hamam ve kese", "Masaj seansı", "Dinlenme alanı"],
    badge: "Önerilen",
  },
] as const;

export const faqs = [
  {
    q: "Uşak'ta en iyi masaj salonu hangisi?",
    a: "Beyaz Spa, Uşak merkezde profesyonel terapistler, hijyenik ortam ve klasik masaj, hamam ile sauna hizmetleriyle Uşak masaj salonu arayanların tercih ettiği spa merkezlerinden biridir. Randevu için bizi arayabilirsiniz.",
  },
  {
    q: "Uşak masaj salonu nerede?",
    a: "Beyaz Spa, Uşak merkezde kolay ulaşılabilir bir konumda hizmet vermektedir. İletişim bölümünden harita ve yol tarifi alabilirsiniz.",
  },
  {
    q: "Uşak spa merkezinde hangi hizmetler var?",
    a: "Uşak Beyaz Spa'da klasik masaj, spor masajı, çift masajı, hamam, kese ve sauna hizmetleri sunulmaktadır. Detaylı bilgi ve randevu için WhatsApp veya telefon ile ulaşın.",
  },
  {
    q: "Uşak masaj randevusu nasıl alınır?",
    a: "WhatsApp veya telefon ile 7/24 randevu talebi oluşturabilirsiniz. Müsaitlik durumuna göre aynı gün Uşak masaj randevusu verilebilir.",
  },
  {
    q: "Masaj seansı ne kadar sürer?",
    a: "Uşak masaj salonumuzda standart seanslar genellikle 50–60 dakika sürer. Hamam ve masaj paketlerinde süre uygulamaya göre değişir.",
  },
  {
    q: "Uşak hamam ve sauna hizmeti var mı?",
    a: "Evet. Beyaz Spa'da geleneksel Türk hamamı, kese, köpük ve sauna uygulamaları sunulmaktadır. Hamam & masaj paketimizde bu hizmetler bir arada yer alır.",
  },
  {
    q: "Uşak'ta çift masajı yapılıyor mu?",
    a: "Evet, çiftlere özel masaj odamızda iki kişilik seans düzenlenmektedir. Randevu için önceden iletişime geçmenizi öneririz.",
  },
  {
    q: "Beyaz Spa çalışma saatleri nedir?",
    a: "Pazartesi–Cumartesi 10:00–22:00, Pazar 11:00–20:00 arası hizmet veriyoruz. Uşak spa randevunuz için bu saatler içinde bizi arayabilirsiniz.",
  },
] as const;

export const testimonials = [
  {
    name: "Ayşe K.",
    initial: "A",
    text: "Uşak'ta masaj salonu ararken Beyaz Spa'yı keşfettim. Masaj sonrası kendimi yenilenmiş hissettim, kesinlikle tavsiye ederim.",
    rating: 5,
  },
  {
    name: "Mehmet Y.",
    initial: "M",
    text: "Uşak spa merkezi olarak çok temiz ve profesyonel bir ortam. Terapist harikaydı, tekrar geleceğim.",
    rating: 5,
  },
  {
    name: "Zeynep A.",
    initial: "Z",
    text: "Hamam ve masaj kombinasyonu muhteşemdi. Uşak'ta böyle kaliteli bir spa bulmak güzel.",
    rating: 5,
  },
] as const;
