import { SITE } from "@/lib/site-config";

export function SeoLocalSection() {
  return (
    <section className="seo-local" aria-labelledby="seo-local-title">
      <div className="seo-local__inner">
        <h2 id="seo-local-title" className="seo-local__title">
          Uşak Masaj Salonu ve Spa Merkezi — Beyaz Spa
        </h2>
        <div className="seo-local__grid">
          <p>
            <strong>Uşak masaj salonu</strong> arayanlar için Beyaz Spa, şehrin merkezinde
            profesyonel masaj, hamam, kese ve sauna hizmetleri sunan bir{" "}
            <strong>Uşak spa merkezidir</strong>. Klasik masaj, spor masajı ve çift masajı
            seçenekleriyle günlük stresinizi atmanıza, kas gerginliğinizi azaltmanıza
            yardımcı oluyoruz.
          </p>
          <p>
            <strong>Uşak spa</strong> deneyimi arayan misafirlerimiz için hijyenik odalar,
            deneyimli terapistler ve sakin bir atmosfer sunuyoruz.{" "}
            <strong>Uşak hamam</strong> ve <strong>Uşak sauna</strong> uygulamalarımız
            geleneksel Türk hamamı kültürüyle modern wellness anlayışını bir araya getirir.
          </p>
          <p>
            Beyaz Spa olarak <strong>Uşak masaj merkezi</strong> konumunda hizmet veriyor;
            randevu için WhatsApp veya telefon ({SITE.phoneDisplay}) ile bize
            ulaşabilirsiniz. <strong>Uşak masaj randevu</strong> taleplerinize aynı gün
            müsaitlik durumuna göre dönüş yapıyoruz.
          </p>
        </div>
      </div>
    </section>
  );
}
