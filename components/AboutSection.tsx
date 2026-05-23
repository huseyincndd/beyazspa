import Link from "next/link";
import { SITE } from "@/lib/site-config";
import { SiteImage } from "./SiteImage";

const WHATSAPP_HREF = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

export function AboutSection() {
  return (
    <section className="about" id="spa" aria-labelledby="about-title">
      <div className="about__wrap">
        {/* Üst: ortalanmış başlık + giriş */}
        <header className="about__intro-block">
          <h2 id="about-title" className="about__title">
            Uşak Masaj, Spa &amp; Wellness — Beyaz Spa
          </h2>
          <p className="about__lead">
            Uşak masaj salonu Beyaz Spa&apos;da ruhunuzu ve bedeninizi dinlendirin. Uşak
            merkezde profesyonel terapistler eşliğinde klasik masaj, hamam ve sauna
            hizmetleriyle yenilenin.
          </p>
          <p className="about__lead">
            Uşak spa merkezimizde hijyenik ortam, özel masaj odaları ve geleneksel hamam
            kültürüyle huzurun, arınmanın ve tazelenmenin keyifli yolculuğuna çıkmaya hazır
            olun.
          </p>
        </header>

        {/* Alt: görsel + içerik */}
        <div className="about__columns">
          <div className="about__col about__col--media">
            <div className="about__figure">
              <SiteImage
                alt="Uşak Beyaz Spa profesyonel masaj uygulaması"
                fill
                sizes="(max-width: 768px) 85vw, 520px"
                className="about__figure-img"
                priority
              />
            </div>
          </div>

          <div className="about__col about__col--content">
            <h3 className="about__heading">
              Uşak&apos;ta <span className="about__heading-accent">Güvenilir</span> Masaj
              Salonu
            </h3>
            <p className="about__body">
              Beyaz Spa, Uşak&apos;ta masaj ve wellness hizmeti arayanlar için özel
              odalarımızda profesyonel terapistlerle hizmet verir. Uşak masaj merkezi
              olarak günün stresini atmanız, kas gerginliğinizi azaltmanız ve kendinizi
              yenilemeniz için sakin, hijyenik ve konforlu bir ortam sunuyoruz.
            </p>
            <ul className="about__list">
              <li>Uşak merkez — kolay ulaşım</li>
              <li>Profesyonel ve deneyimli terapistler</li>
              <li>Klasik masaj, hamam, sauna hizmetleri</li>
            </ul>
            <Link
              href={WHATSAPP_HREF}
              className="about__cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Randevu Al
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
