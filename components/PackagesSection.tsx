import Link from "next/link";
import Image from "next/image";
import { experiences } from "@/lib/content";
import { SITE } from "@/lib/site-config";
import { SectionHeading } from "./SectionHeading";

const WHATSAPP = `https://wa.me/${SITE.phone}?text=${encodeURIComponent("Merhaba, masaj randevusu almak istiyorum.")}`;

export function PackagesSection() {
  return (
    <section className="sp" id="firsatlar" aria-labelledby="firsatlar-title">
      <div className="sp__inner">
        <SectionHeading
          id="firsatlar-title"
          title="Uşak Masaj ve Spa Deneyimleri"
          subtitle="Beyaz Spa Uşak masaj merkezinde sunduğumuz uygulamalar. Randevu için bizi arayın."
        />

        <div className="pkg-grid">
          {experiences.map((pkg) => (
            <article key={pkg.title} className="pkg-card">
              <div className="pkg-card__arch">
                <Image
                  src={pkg.image}
                  alt={`${pkg.title} - Beyaz Spa Uşak`}
                  fill
                  sizes="(max-width: 768px) 90vw, 380px"
                  className="pkg-card__img"
                />
                <span className="pkg-card__badge">{pkg.badge}</span>
              </div>
              <div className="pkg-card__body">
                <p className="pkg-card__sub">{pkg.subtitle}</p>
                <h3 className="pkg-card__title">
                  {pkg.title}
                  <span className="visually-hidden"> — Uşak Beyaz Spa</span>
                </h3>
                <ul className="pkg-card__list">
                  {pkg.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="sp__footer">
          <Link href={WHATSAPP} className="sp__btn" target="_blank" rel="noopener noreferrer">
            Randevu Al
          </Link>
        </div>
      </div>
    </section>
  );
}
