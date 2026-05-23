import Link from "next/link";
import { SITE } from "@/lib/site-config";

const WHATSAPP = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

type ReservationCtaProps = {
  className?: string;
};

function FloralDecor() {
  return (
    <svg
      className="rcta__floral"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 80c15-25 35-40 55-45M15 55c20-5 40 5 50 25M45 15c5 18 0 38-10 55"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M30 70c8-12 18-20 28-22M25 50c10-2 22 4 28 16"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="18" cy="78" r="3" fill="currentColor" opacity="0.5" />
      <circle cx="48" cy="22" r="2.5" fill="currentColor" opacity="0.4" />
      <path
        d="M55 35c6 8 8 18 5 28M62 42c4 6 5 14 3 22"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.85 21 3 13.15 3 3a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z" />
    </svg>
  );
}

export function ReservationCta({ className = "" }: ReservationCtaProps) {
  return (
    <aside className={`rcta ${className}`.trim()}>
      <FloralDecor />

      <div className="rcta__text">
        <strong className="rcta__title">Hemen Rezervasyon Yapın</strong>
        <p className="rcta__desc">
          Uşak masaj ve spa randevunuz için WhatsApp veya telefonla hemen iletişime geçin.
          Klasik masaj, hamam ve sauna hizmetlerimiz hakkında bilgi alın.
        </p>
      </div>

      <div className="rcta__actions">
        <Link
          href={WHATSAPP}
          className="rcta__btn rcta__btn--wa"
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Whatsapp
        </Link>
        <Link href={`tel:+${SITE.phone}`} className="rcta__btn rcta__btn--call">
          <PhoneIcon />
          Hemen Ara
        </Link>
      </div>
    </aside>
  );
}
