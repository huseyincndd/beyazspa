import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site-config";
import { SPA_IMAGES } from "@/lib/spa-images";
import { SectionHeading } from "./SectionHeading";
import { ReservationCta } from "./ReservationCta";

export function ContactSection() {
  return (
    <section className="sp" id="iletisim" aria-labelledby="iletisim-title">
      <div className="sp__inner">
        <SectionHeading
          id="iletisim-title"
          title="Uşak Masaj Salonu İletişim"
          subtitle="Beyaz Spa Uşak — adres, telefon ve harita. Masaj randevusu için hemen arayın."
        />

        <div className="contact-banner">
          <Image
            src={SPA_IMAGES.contact}
            alt="Uşak masaj salonu Beyaz Spa — iletişim ve randevu"
            fill
            sizes="100vw"
            className="contact-banner__img"
          />
          <div className="contact-banner__overlay">
            <p className="contact-banner__text">Sizi bekliyoruz — hemen randevu alın</p>
          </div>
        </div>

        <div className="contact-layout">
          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-card__label">Adres</span>
              <p className="contact-card__val">{SITE.address}</p>
            </div>
            <div className="contact-card">
              <span className="contact-card__label">Telefon</span>
              <Link href={`tel:+${SITE.phone}`} className="contact-card__link">
                {SITE.phoneDisplay}
              </Link>
            </div>
            <div className="contact-card">
              <span className="contact-card__label">E-posta</span>
              <Link href={`mailto:${SITE.email}`} className="contact-card__link">
                {SITE.email}
              </Link>
            </div>
            <div className="contact-card">
              <span className="contact-card__label">Çalışma Saatleri</span>
              <ul className="contact-card__hours">
                {SITE.hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="contact-map">
            <iframe
              title="Beyaz Spa Uşak harita"
              src={`https://maps.google.com/maps?q=${encodeURIComponent("Uşak masaj salonu")}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <ReservationCta />
      </div>
    </section>
  );
}
