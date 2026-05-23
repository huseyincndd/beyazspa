import Image from "next/image";
import { faqs } from "@/lib/content";
import { SPA_IMAGES } from "@/lib/spa-images";
import { SectionHeading } from "./SectionHeading";

export function FaqSection() {
  return (
    <section className="sp sp--soft" aria-labelledby="sss-title">
      <div className="sp__inner">
        <SectionHeading
          id="sss-title"
          title="Uşak Masaj Salonu Hakkında SSS"
          subtitle="Uşak spa, masaj, hamam ve randevu hakkında sık sorulan sorular."
        />

        <div className="faq-layout">
          <div className="faq-layout__media">
            <div className="faq-layout__frame">
              <Image
                src={SPA_IMAGES.faq}
                alt="Uşak spa merkezi Beyaz Spa wellness ortamı"
                fill
                sizes="(max-width: 900px) 100vw, 400px"
                className="faq-layout__img"
              />
            </div>
          </div>
          <div className="faq-layout__content">
            <div className="faq-box">
              {faqs.map((item) => (
                <details key={item.q} className="faq-row">
                  <summary className="faq-row__q">{item.q}</summary>
                  <p className="faq-row__a">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
