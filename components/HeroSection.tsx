import Image from "next/image";
import Link from "next/link";
import { CloudTransition } from "./CloudTransition";

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <Image
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1920&q=80"
          alt="Uşak masaj salonu Beyaz Spa — profesyonel spa ve masaj ortamı"
          fill
          priority
          sizes="100vw"
          className="hero__image"
        />
        <div className="hero__overlay" />
      </div>

      <div className="hero__content">
        <h1 id="hero-title" className="hero__title">
          Uşak Masaj Salonu | Beyaz Spa
        </h1>
        <p className="hero__subtitle">
          Uşak&apos;ın spa ve masaj merkezi — klasik masaj, hamam, sauna. Randevu için
          hemen arayın.
        </p>
        <nav className="hero__breadcrumb" aria-label="Sayfa konumu">
          <Link href="/">Anasayfa</Link>
          <span className="hero__breadcrumb-sep" aria-hidden="true">
            |
          </span>
          <span className="hero__breadcrumb-current">Uşak Masaj &amp; Spa</span>
        </nav>
      </div>

      <CloudTransition />
    </section>
  );
}
