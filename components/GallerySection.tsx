import Image from "next/image";
import { SPA_IMAGES } from "@/lib/spa-images";
import { SectionHeading } from "./SectionHeading";

export function GallerySection() {
  return (
    <section className="sp sp--soft" id="galeri" aria-labelledby="galeri-title">
      <div className="sp__inner">
        <SectionHeading
          id="galeri-title"
          title="Uşak Spa Salonumuzdan Kareler"
          subtitle="Beyaz Spa Uşak masaj ve spa merkezi — salon atmosferi ve uygulamalarımız."
        />

        <div className="gal-grid">
          {SPA_IMAGES.gallery.map((item, i) => (
            <figure
              key={item.alt}
              className={`gal-item${i === 0 || i === 6 ? " gal-item--wide" : ""}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="gal-item__img"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
