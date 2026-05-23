"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { SITE } from "@/lib/site-config";

const navItems = [
  { label: "Salonumuz", href: "#tesisler" },
  { label: "Deneyimler", href: "#firsatlar" },
  { label: "Galeri", href: "#galeri" },
  { label: "İletişim", href: "#iletisim" },
] as const;

const WHATSAPP = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMenu]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) closeMenu();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [closeMenu]);

  return (
    <header className={`site-header${menuOpen ? " site-header--open" : ""}`}>
      <div className="site-header__bar">
        <Link
          href="/"
          className="site-header__logo"
          aria-label="Beyaz Spa ana sayfa"
          onClick={closeMenu}
        >
          <span className="site-header__logo-mark" aria-hidden="true">
            BS
          </span>
          <span className="site-header__logo-text">
            <span className="site-header__logo-name">BEYAZ SPA</span>
            <span className="site-header__logo-sub">Uşak Masaj & Wellness</span>
            <span className="site-header__stars" aria-hidden="true">
              ★★★★
            </span>
          </span>
        </Link>

        <nav className="site-header__nav" aria-label="Ana menü">
          <ul className="site-header__menu">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="site-header__link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          onClick={toggleMenu}
        >
          <span className="site-header__toggle-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`site-header__mobile${menuOpen ? " site-header__mobile--open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="site-header__backdrop"
          aria-label="Menüyü kapat"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
        />
        <nav className="site-header__drawer" aria-label="Mobil menü">
          <ul className="site-header__drawer-menu">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="site-header__drawer-link"
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="site-header__drawer-actions">
            <Link
              href={WHATSAPP}
              className="site-header__drawer-btn site-header__drawer-btn--wa"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              WhatsApp Randevu
            </Link>
            <Link
              href={`tel:+${SITE.phone}`}
              className="site-header__drawer-btn site-header__drawer-btn--call"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              Hemen Ara
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
