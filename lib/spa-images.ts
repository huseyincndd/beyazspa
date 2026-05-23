/** Kullanıcı tarafından sağlanan salon görselleri (hero & hakkımızda hariç) */

const IMG = {
  deal: "https://grpstat.com/DealImages/G-jsiaovlq/aa12324_600-400.jpg",
  spaPool: "https://spa.tr/wp-content/uploads/2025/09/Cinar-spa-fitness-havuz-Mersin-0.jpg",
  sakura: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/63/9f/04/sakura-massage-spa.jpg?w=900&h=500&s=1",
  welcome: "https://www.grenspa.com/wp-content/uploads/2025/04/foto-welcome-1.webp",
  massage: "https://www.wayspa.com/wp-content/uploads/2024/01/iStock-1767495890.jpeg",
  backMassage:
    "https://www.aquasana.co.uk/treatments/massage-treatments/elemis-freestyle-deep-tissue-massage-55/_jcr_content/image.coreimg.jpeg/1757086067209/aqua-sana-sf---back-massage--04-01--23--005--.jpeg",
  spaCenter:
    "https://www.gypsophilamarine.com/panel/uploads/spacenter/1329-aktivite-spa-masaj-2.jpg",
  hyatt:
    "https://assets.hyatt.com/content/dam/hyatt/hyattdam/images/2022/08/11/0646/ISTAN-P0195-Gaia-Spa-Massage.jpg/ISTAN-P0195-Gaia-Spa-Massage.16x9.jpg",
  wellborn:
    "https://www.wellbornhotel.com/wp-content/uploads/2025/03/Kocaelide-Bayram-Otel-Spa-ve-Masaj-Icin-Ilk-Tercih_7546.webp",
  blog: "https://livewellhealthandphysiotherapy.com/wp-content/uploads/2021/11/Blog-Images-23-1-1080x675.jpg",
  hamam:
    "https://cdn.spa.tr/wp-content/uploads/2025/09/My-Spa-Massage-Turkish-Hamam-Istanbul.jpg",
  hotel: "https://wyndhamafyonkarahisar.hotels-tr.com/wp-content/uploads/2023/10/985-img_4.jpg",
  enuygun: "https://cdn2.enuygun.com/media/lib/1200x675/uploads/image/spa-66775.webp",
} as const;

export const SPA_IMAGES = {
  facilities: {
    masaj: IMG.hyatt,
    hamam: IMG.hamam,
  },
  packages: {
    klasik: IMG.massage,
    cift: IMG.sakura,
    hamamMasaj: IMG.wellborn,
  },
  benefits: IMG.backMassage,
  faq: IMG.spaCenter,
  contact: IMG.welcome,
  gallery: [
    { src: IMG.deal, alt: "Uşak masaj salonu Beyaz Spa" },
    { src: IMG.spaPool, alt: "Uşak spa merkezi dinlenme alanı" },
    { src: IMG.sakura, alt: "Uşak masaj uygulama odası" },
    { src: IMG.welcome, alt: "Uşak Beyaz Spa karşılama alanı" },
    { src: IMG.massage, alt: "Uşak klasik masaj seansı" },
    { src: IMG.backMassage, alt: "Uşak masaj salonu sırt masajı" },
    { src: IMG.spaCenter, alt: "Uşak spa merkezi atmosferi" },
    { src: IMG.hyatt, alt: "Uşak profesyonel masaj uygulaması" },
    { src: IMG.wellborn, alt: "Uşak spa masaj odası" },
    { src: IMG.blog, alt: "Uşak masaj terapisi seansı" },
    { src: IMG.hamam, alt: "Uşak hamam kese ve spa" },
    { src: IMG.hotel, alt: "Uşak sauna ve wellness" },
    { src: IMG.enuygun, alt: "Uşak Beyaz Spa wellness ortamı" },
  ],
} as const;
