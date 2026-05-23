import Link from "next/link";
import { SITE } from "@/lib/site-config";

const links = [
  { label: "Salonumuz", href: "#tesisler" },
  { label: "Deneyimler", href: "#firsatlar" },
  { label: "Galeri", href: "#galeri" },
  { label: "İletişim", href: "#iletisim" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ft">
      <div className="ft__inner">
        <div className="ft__brand">
          <p className="ft__logo">BEYAZ SPA</p>
          <p className="ft__tag">{SITE.tagline}</p>
          <p className="ft__seo">
            Uşak masaj, Uşak spa, Uşak hamam ve sauna — Beyaz Spa Uşak masaj merkezi.
          </p>
          <p className="ft__meta">{SITE.address}</p>
          <p className="ft__meta">
            <a href={`tel:+${SITE.phone}`}>{SITE.phoneDisplay}</a>
            {" · "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
        <nav className="ft__nav" aria-label="Alt menü">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="ft__copy">
        © {year} {SITE.name}. Uşak masaj salonu ve spa merkezi. Tüm hakları saklıdır.
      </p>
    </footer>
  );
}
