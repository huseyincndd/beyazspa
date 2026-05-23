import Image from "next/image";
import { facilities } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function FacilitiesSection() {
  return (
    <section className="sp sp--fac" id="tesisler" aria-labelledby="tesisler-title">
      <div className="sp__inner">
        <SectionHeading
          id="tesisler-title"
          title="Uşak Masaj Salonumuzda Neler Var?"
          subtitle="Beyaz Spa Uşak — masaj, hamam ve sauna uygulamalarımız."
        />

        <div className="fac-showcase">
          {facilities.map((item, i) => (
            <article key={item.title} className="fac-card">
              <span className="fac-card__index" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="fac-card__media">
                <Image
                  src={item.image}
                  alt={`Uşak Beyaz Spa — ${item.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="fac-card__img"
                />
                <div className="fac-card__overlay" aria-hidden="true" />
              </div>

              <div className="fac-card__body">
                <span className="fac-card__tag">{item.tag}</span>
                <h3 className="fac-card__title">{item.title}</h3>
                <p className="fac-card__text">{item.text}</p>
                <ul className="fac-card__highlights">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="fac-strip">
          <div className="fac-strip__item">
            <span className="fac-strip__icon" aria-hidden="true">
              ✦
            </span>
            <span className="fac-strip__label">Profesyonel terapistler</span>
          </div>
          <div className="fac-strip__item">
            <span className="fac-strip__icon" aria-hidden="true">
              ✦
            </span>
            <span className="fac-strip__label">Hijyenik ve sakin ortam</span>
          </div>
          <div className="fac-strip__item">
            <span className="fac-strip__icon" aria-hidden="true">
              ✦
            </span>
            <span className="fac-strip__label">Uşak merkez konum</span>
          </div>
        </div>

      </div>
    </section>
  );
}
