import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Clock,
  Heart,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { jsonLdString } from '@/lib/sanitizeServer';
import {
  BreadcrumbItem,
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildServiceSchema,
  CoreFaqItem,
} from '@/lib/seoSchema';

const WhatsAppIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.765.46 3.488 1.332 5.006L2.128 21.87l4.982-1.306A9.957 9.957 0 0012.012 22c5.532 0 10.012-4.48 10.012-10.012C22.024 6.48 17.544 2 12.012 2zm5.46 13.654c-.26-.13-1.542-.762-1.78-.85-.238-.088-.412-.13-.586.13-.174.26-.674.85-.826 1.024-.152.174-.304.196-.564.066a7.286 7.286 0 01-2.146-1.32c-.822-.71-1.378-1.586-1.54-1.846-.162-.26-.018-.4.112-.53.118-.118.26-.304.39-.456.13-.152.174-.26.26-.434.088-.174.044-.326-.022-.456-.066-.13-.586-1.412-.804-1.934-.212-.508-.426-.438-.586-.446-.152-.008-.326-.008-.5-.008a.964.964 0 00-.694.326c-.238.26-.912.89-.912 2.172 0 1.282.934 2.52 1.064 2.694.13.174 1.836 2.802 4.444 3.896.62.26 1.106.416 1.482.532.622.194 1.188.166 1.636.1.498-.074 1.542-.63 1.76-1.24.218-.61.218-1.13.152-1.24-.066-.11-.24-.174-.5-.304z" />
  </svg>
);

export interface LandingSection {
  heading: string;
  paragraphs: string[];
  bullets?: { title: string; text: string }[];
}

export interface LandingInternalLink {
  href: string;
  label: string;
  desc: string;
}

export interface SeoLandingPageProps {
  slug: string;
  path: string;
  eyebrow: string;
  placeLabel: string;
  h1: string;
  heroLede: string;
  whatsappText: string;
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  areaServed: string[];
  breadcrumbs: BreadcrumbItem[];
  sections: LandingSection[];
  faqs: CoreFaqItem[];
  relatedLinks: LandingInternalLink[];
}

export default function SeoLandingPage({
  slug,
  path,
  eyebrow,
  placeLabel,
  h1,
  heroLede,
  whatsappText,
  serviceName,
  serviceType,
  serviceDescription,
  areaServed,
  breadcrumbs,
  sections,
  faqs,
  relatedLinks,
}: SeoLandingPageProps) {
  const whatsappUrl = `https://wa.me/905078751503?text=${encodeURIComponent(whatsappText)}`;

  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const faqSchema = buildFaqPageSchema(faqs);
  const serviceSchema = buildServiceSchema({
    path,
    name: serviceName,
    serviceType,
    description: serviceDescription,
    areaServed,
  });

  return (
    <div className="ed-page seo-lp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqSchema) }}
      />

      {/* ── ÜST KAPAK + BREADCRUMB + GÜVEN KARTI + CTA ── */}
      <header className="ed-hero seo-lp-hero">
        <div className="hx-grain" aria-hidden="true" />
        <div className="hm-wrap">
          <nav className="ed-breadcrumb" aria-label="Sayfa yolu">
            {breadcrumbs.map((item, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={item.name}>
                  {idx > 0 && <ChevronRight size={13} aria-hidden="true" />}
                  {!isLast && item.path ? (
                    <Link href={item.path}>{item.name}</Link>
                  ) : (
                    <span>{item.name}</span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          <div className="ed-hero-bar">
            <span className="ed-hero-eyebrow">{eyebrow}</span>
            <span className="ed-hero-rule" aria-hidden="true" />
            <span className="ed-hero-place">{placeLabel}</span>
          </div>

          <div className="seo-lp-hero-grid">
            <div className="seo-lp-hero-main">
              <div className="hx-trust-card">
                <div className="hx-trust-top">
                  <div className="hx-psych-avatar">
                    <Image
                      src="/pskfurkanmanav.jpeg"
                      alt="Psikolog Furkan Manav"
                      fill
                      priority
                      sizes="68px"
                      style={{ objectFit: 'cover', objectPosition: 'center 16%' }}
                    />
                  </div>
                  <div className="hx-trust-title-wrap">
                    <span className="seo-lp-psych-name">Psikolog Furkan Manav</span>
                    <Link href="/ben-kimim" className="hx-trust-bio-link">
                      <span>Hakkımda</span>
                      <ArrowUpRight size={13} strokeWidth={1.7} />
                    </Link>
                  </div>
                </div>

                <h1 className="seo-lp-h1">{h1}</h1>

                <ul className="hx-trust-badges" aria-label="Temel Bilgiler">
                  <li>
                    <Heart size={15} strokeWidth={1.8} />
                    <span>Varoluşçu ve Psikanalitik Yaklaşım</span>
                  </li>
                  <li>
                    <MapPin size={15} strokeWidth={1.8} />
                    <span>Çankaya&apos;da bulunan ofisimizde yüz yüze ve online görüşme</span>
                  </li>
                  <li>
                    <Lock size={15} strokeWidth={1.8} />
                    <span>%100 Gizlilik · Yetişkin Bireysel Görüşme · 45 Dakika</span>
                  </li>
                </ul>
              </div>

              <p className="hx-empathy-lede">{heroLede}</p>

              <div className="hx-cta-stack">
                <div className="hx-cta-item">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-source={`lp_${slug}_hero_whatsapp`}
                    className="hx-cta-wa"
                  >
                    <WhatsAppIcon />
                    <span>WhatsApp&apos;tan Yaz — 15 Dk Ücretsiz Ön Görüşme</span>
                  </a>
                </div>
                <div className="hx-cta-item">
                  <a
                    href="tel:+905078751503"
                    data-track-source={`lp_${slug}_hero_call`}
                    className="hx-cta-call"
                  >
                    <Phone size={18} strokeWidth={2} />
                    <span>Hemen Ara · 0507 875 15 03</span>
                  </a>
                </div>
              </div>
            </div>

            <aside className="seo-lp-summary-box" aria-label="Görüşme Özeti">
              <span className="seo-lp-summary-label">3 Adımda Görüşme Süreci</span>
              <div className="seo-lp-summary-steps">
                <div className="seo-lp-summary-step">
                  <Clock size={16} strokeWidth={1.8} />
                  <div>
                    <strong>15 Dk Ücretsiz Ön Görüşme</strong>
                    <p>Karar vermeden önce telefonda veya görüntülü kısaca tanışır, sorularınızı yanıtlarım.</p>
                  </div>
                </div>
                <div className="seo-lp-summary-step">
                  <Calendar size={16} strokeWidth={1.8} />
                  <div>
                    <strong>45 Dakikalık Düzenli Seanslar</strong>
                    <p>Çankaya&apos;da bulunan ofisimizde yüz yüze veya online formatta haftalık düzenle ilerlenir.</p>
                  </div>
                </div>
                <div className="seo-lp-summary-step">
                  <ShieldCheck size={16} strokeWidth={1.8} />
                  <div>
                    <strong>Tam Gizlilik ve Etik Çerçeve</strong>
                    <p>Tüm görüşmeler mesleki etik ilkelere ve tam mahremiyete bağlı kalarak yürütülür.</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* ── ÖZGÜN İÇERİK BÖLÜMLERİ ── */}
      <main className="hm-wrap ed-body seo-lp-body">
        <article className="seo-lp-article">
          {sections.map((section) => (
            <section key={section.heading} className="seo-lp-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="seo-lp-bullets">
                  {section.bullets.map((b) => (
                    <li key={b.title}>
                      <strong>{b.title}:</strong> {b.text}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        {/* ── SAYFAYA ÖZEL SSS BÖLÜMÜ ── */}
        <section className="seo-lp-faq" aria-labelledby={`faq-${slug}`}>
          <div className="hm-sec-bar">
            <span className="hm-sec-label">Sıkça Sorulan Sorular</span>
            <span className="hm-sec-rule" aria-hidden="true" />
            <span className="hm-sec-meta">{faqs.length} Soru</span>
          </div>
          <h2 id={`faq-${slug}`} className="seo-lp-faq-title">
            Merak Edilenler
          </h2>
          <div className="hm-faq-grid">
            {faqs.map((item) => (
              <article key={item.question} className="hm-faq-item">
                <h3 className="hm-faq-q">{item.question}</h3>
                <p className="hm-faq-a">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── ALT DÖNÜŞÜM ÇAĞRISI ── */}
        <section className="seo-consult-cta" aria-label="Ön Görüşme Planlayın">
          <span className="seo-consult-eyebrow">Çankaya&apos;da Bulunan Ofisimizde Yüz Yüze ve Online</span>
          <h2 className="seo-consult-title">İlk Adımı Baskısız Bir Ön Görüşmeyle Atın</h2>
          <p className="seo-consult-desc">
            Süreç, seans sıklığı ve uygun saatler hakkında bilgi almak için doğrudan WhatsApp&apos;tan yazabilir veya telefonla ulaşabilirsiniz.
          </p>
          <div className="seo-consult-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track-source={`lp_${slug}_bottom_whatsapp`}
              className="seo-cta-wa"
            >
              <WhatsAppIcon />
              <span>WhatsApp&apos;tan Yaz — 15 Dk Ön Görüşme</span>
            </a>
            <a
              href="tel:+905078751503"
              data-track-source={`lp_${slug}_bottom_call`}
              className="seo-cta-call"
            >
              <Phone size={16} />
              <span>Hemen Ara · 0507 875 15 03</span>
            </a>
          </div>
        </section>

        {/* ── İLGİLİ SAYFALAR (İÇ BAĞLANTI AĞI) ── */}
        <section className="seo-lp-related" aria-label="Diğer Hizmet ve Bilgi Sayfaları">
          <div className="seo-related-head">
            <h2>İlgili Sayfalar ve Rehberler</h2>
            <Link href="/sss">Tüm SSS Rehberleri</Link>
          </div>
          <div className="seo-lp-related-grid">
            {relatedLinks.map((link) => (
              <Link key={link.href} href={link.href} className="seo-lp-related-card">
                <div className="seo-lp-related-top">
                  <span>{link.label}</span>
                  <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
                </div>
                <p>{link.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
