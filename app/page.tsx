import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import HomeClient from '@/components/HomeClient';
import './home.css';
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
      <section className="fm-band fm-faq" aria-labelledby="home-faq-title">
        <div className="fm-wrap">
          <header className="fm-band-head">
            <div>
              <span className="fm-kicker">Görüşme Süreci ve Bilgiler · Çankaya, Ankara · Online</span>
              <h2 id="home-faq-title" className="fm-band-title">
                Sıkça Sorulan Sorular
              </h2>
              <p className="fm-band-sub">
                Çankaya&apos;da bulunan ofisimizde yüz yüze görüşmeler, online psikolojik destek ve 15 dakikalık ücretsiz ön görüşme süreci hakkında temel bilgiler.
              </p>
            </div>
            <div className="fm-band-ctrl">
              <Link href="/sss" className="fm-link">
                <span>Tüm Soruları İncele</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </header>

          <div className="fm-faq-grid">
            {CORE_FAQ_ITEMS.map((item) => (
              <article key={item.question} className="fm-faq-item">
                <h3 className="fm-faq-q">{item.question}</h3>
                <p className="fm-faq-a">{item.answer}</p>
              </article>
            ))}
          </div>

          {/* Öne Çıkan Detaylı SSS Rehberleri (Güçlü İç Bağlantı Ağı) */}
          <div className="fm-guides">
            <span className="fm-group-label">En çok merak edilen konular</span>
            <div className="fm-chips">
              {FEATURED_FAQ_GUIDES.map((guide) => (
                <Link key={guide.id} href={`/sss/${guide.id}`} className="fm-chip">
                  <span>{guide.label}</span>
                  <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
