import Image from "next/image";
import { SPA_IMAGES } from "@/lib/spa-images";
import { SectionHeading } from "./SectionHeading";

const items = [
  "Kas gerginliğini azaltır, esnekliği artırır",
  "Kan dolaşımını hızlandırarak enerji verir",
  "Stres ve uykusuzluğa karşı etkilidir",
  "Bağışıklık sistemini destekler",
  "Cilt sağlığını ve detoks sürecini destekler",
  "Zihinsel dinginlik ve yaşam kalitesini yükseltir",
];

export function BenefitsSection() {
  return (
    <section className="sp sp--brand" aria-labelledby="fayda-title">
      <div className="sp__inner">
        <div className="benefit-layout">
          <div className="benefit-layout__media">
            <div className="benefit-layout__frame">
              <Image
                src={SPA_IMAGES.benefits}
                alt="Masajın faydaları - Beyaz Spa Uşak"
                fill
                sizes="(max-width: 900px) 100vw, 520px"
                className="benefit-layout__img"
              />
            </div>
          </div>
          <div className="benefit-layout__content">
            <SectionHeading
              id="fayda-title"
              title="Uşak'ta Masaj Yaptırmanın Faydaları"
              subtitle="Uşak Beyaz Spa'da düzenli masaj ve spa uygulamalarının beden ve zihin sağlığına katkıları."
              align="left"
              light
            />
            <ul className="benefit-list">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
