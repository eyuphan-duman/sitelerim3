import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import HomeClient from '@/components/HomeClient';
import { jsonLdString } from '@/lib/sanitizeServer';
import { buildFaqPageSchema, buildHeroVideoSchema, CORE_FAQ_ITEMS, SITE_URL } from '@/lib/seoSchema';
import { getAllArticlesServer } from '@/lib/contentServer';

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: 'Psikolog Furkan Manav | Ankara Çankaya ve Online Psikolojik Destek',
  },
  description:
    "Psikolog Furkan Manav ile Ankara Çankaya'da bulunan ofisimizde yüz yüze ve tüm Türkiye'ye online yetişkin bireysel psikolojik destek. Varoluşçu ve psikanalitik yaklaşım, 15 dakikalık ücretsiz ön görüşme.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Psikolog Furkan Manav | Ankara Çankaya ve Online Psikolojik Destek',
    description:
      "Çankaya'da bulunan ofisimizde yüz yüze ve online yetişkin bireysel psikolojik destek. 15 dakikalık ücretsiz ön görüşme planlayın.",
    url: SITE_URL,
    type: 'website',
    locale: 'tr_TR',
      images: [
        {
          url: `${SITE_URL}/pskfurkanmanav.jpeg`,
          width: 1200,
          height: 630,
          alt: 'Psikolog Furkan Manav',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Psikolog Furkan Manav | Ankara Çankaya ve Online Psikolojik Destek',
      description:
        "Çankaya'da bulunan ofisimizde yüz yüze ve online yetişkin bireysel psikolojik destek. 15 dakikalık ücretsiz ön görüşme planlayın.",
      images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
    },
  };

const FEATURED_FAQ_GUIDES = [
  { id: 'bunalimdayim-ne-yapmam-lazim', label: 'Bunalımdayım, Ne Yapmam Lazım?' },
  { id: 'depresyon-nedir-nasil-cikilir', label: 'Depresyon Nedir, Nasıl Çıkılır?' },
  { id: 'panik-atak-aninda-ne-yapilmali', label: 'Panik Atak Anında Ne Yapılmalı?' },
  { id: 'kaygi-anksiyete-bozuklugu-belirtileri', label: 'Kaygı Bozukluğu Belirtileri' },
  { id: 'terapi-bagimlilik-yapar-mi', label: 'Terapi Bağımlılık Yapar mı?' },
  { id: 'psikologa-ne-zaman-gidilmeli', label: 'Psikoloğa Ne Zaman Gidilmeli?' },
  { id: 'icimde-sebepsiz-bir-sikinti-var', label: 'İçimde Sebepsiz Bir Sıkıntı Var' },
  { id: 'gece-uyuyamiyorum-zihnim-susmuyor', label: 'Gece Uyuyamıyorum, Zihnim Susmuyor' },
  { id: 'ankara-cankaya-psikolog-secimi', label: "Ankara Çankaya'da Psikolog Seçimi" },
  { id: 'online-psikolog-gorusmesi-nasil-yapilir', label: 'Online Psikolog Görüşmesi Etkili midir?' },
];

export default async function HomePage() {
  const faqSchema = buildFaqPageSchema(CORE_FAQ_ITEMS);
  const heroVideoSchema = buildHeroVideoSchema();
  const allArticles = await getAllArticlesServer();
  const initialArticles = allArticles.slice(0, 8);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(heroVideoSchema) }}
      />

      <HomeClient initialArticles={initialArticles} />

      {/* ══════════════════ SSR SIKÇA SORULAN SORULAR (GEO / ORGANİK SEO) ══════════════════ */}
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

          {/* Öne Çıkan Detaylı SSS Rehberleri (Güçlü İç Bağlantı Ağı) */}
          <div className="hm-faq-guides">
            <span className="hm-faq-guides-label">En Çok Merak Edilen Konular</span>
            <div className="hm-faq-guides-list">
              {FEATURED_FAQ_GUIDES.map((guide) => (
                <Link key={guide.id} href={`/sss/${guide.id}`} className="hm-faq-guide-link">
                  <span>{guide.label}</span>
                  <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
