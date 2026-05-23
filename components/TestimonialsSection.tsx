import { testimonials } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function TestimonialsSection() {
  return (
    <section className="sp" aria-labelledby="yorum-title">
      <div className="sp__inner">
        <SectionHeading
          id="yorum-title"
          title="Misafir Yorumları"
          subtitle="Uşak masaj salonu Beyaz Spa'da hizmet alan misafirlerimizin yorumları."
        />

        <div className="rev-grid">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="rev-card">
              <div className="rev-card__avatar" aria-hidden="true">
                {t.initial}
              </div>
              <div className="rev-card__stars" aria-label={`${t.rating} yıldız`}>
                {"★".repeat(t.rating)}
              </div>
              <p className="rev-card__text">&ldquo;{t.text}&rdquo;</p>
              <footer className="rev-card__author">{t.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
