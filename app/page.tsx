import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import HomeClient from '@/components/HomeClient';
import { jsonLdString } from '@/lib/sanitizeServer';
import { buildFaqPageSchema, CORE_FAQ_ITEMS, SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'Psikolog Furkan Manav | Ankara Çankaya ve Online Psikolojik Destek',
  description:
    "Psikolog Furkan Manav ile Ankara Çankaya'da yüz yüze ve tüm Türkiye'ye online yetişkin bireysel psikolojik destek. Varoluşçu ve psikanalitik yaklaşım, 15 dakikalık ücretsiz ön görüşme.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Psikolog Furkan Manav | Ankara Çankaya ve Online Psikolojik Destek',
    description:
      "Ankara Çankaya'da yüz yüze ve online yetişkin bireysel psikolojik destek. 15 dakikalık ücretsiz ön görüşme planlayın.",
    url: SITE_URL,
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/pskfurkanmanav.jpeg`,
        width: 1200,
        height: 630,
        alt: 'Psikolog Furkan Manav',
      },
    ],
  },
};

export default function HomePage() {
  const faqSchema = buildFaqPageSchema(CORE_FAQ_ITEMS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqSchema) }}
      />

      <HomeClient />

      {/* ══════════════════ SSR SIKÇA SORULAN SORULAR (GEO / AI SEO) ══════════════════ */}
      <section className="hm-section hm-faq" aria-labelledby="home-faq-title">
        <div className="hm-wrap">
          <div className="hm-sec-bar">
            <span className="hm-sec-label">Görüşme Süreci ve Bilgiler</span>
            <span className="hm-sec-rule" aria-hidden="true" />
            <span className="hm-sec-meta">Çankaya, Ankara · Online</span>
          </div>

          <div className="hm-header-row">
            <div>
              <h2 id="home-faq-title" className="hm-sec-title">
                Sıkça Sorulan Sorular
              </h2>
              <p className="hm-sec-sub">
                Çankaya&apos;da bulunan ofisimizde yüz yüze görüşmeler, online psikolojik destek ve 15 dakikalık ücretsiz ön görüşme süreci hakkında temel bilgiler.
              </p>
            </div>
            <Link href="/sss" className="hm-all-link">
              <span>Tüm Soruları İncele</span>
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </div>

          <div className="hm-faq-grid">
            {CORE_FAQ_ITEMS.map((item) => (
              <article key={item.question} className="hm-faq-item">
                <h3 className="hm-faq-q">{item.question}</h3>
                <p className="hm-faq-a">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
