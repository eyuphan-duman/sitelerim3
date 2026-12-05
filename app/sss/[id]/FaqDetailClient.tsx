'use client';

import { ADMIN_PATH } from '@/lib/adminPath';
import { safeHtml } from '@/lib/sanitize';
import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Clock,
  Edit3,
  Link2,
  MessageCircle,
  Phone,
  Tag,
  UserCheck,
} from 'lucide-react';
import toast from 'react-hot-toast';

const ADMIN_EMAILS = ['pskfurkan.manav@gmail.com', 'furkan@furkanmanav.com'];

interface RelatedLink {
  id: string;
  title: string;
  category?: string;
}

interface Props {
  id: string;
  initialFaq: any;
  readingMinutes?: number;
  relatedFaqs?: RelatedLink[];
  relatedArticles?: RelatedLink[];
}

export default function FaqDetailClient({
  initialFaq: faq,
  readingMinutes = 2,
  relatedFaqs = [],
  relatedArticles = [],
}: Props) {
  const { user } = useAuth();
  const isAdmin = ADMIN_EMAILS.includes(user?.email || '');

  const dateStr =
    faq.createdAt || faq.date
      ? format(new Date(faq.createdAt || faq.date), 'd MMMM yyyy', { locale: tr })
      : '';

  const whatsappUrl = `https://wa.me/905078751503?text=${encodeURIComponent(
    `Merhaba Furkan Bey, "${faq.title}" yazınızı okudum. 15 dakikalık ücretsiz ön görüşme için bilgi almak istiyorum.`
  )}`;

  return (
    <div className="yz-detail-page">
      <div className="yz-detail-container">
        {/* ── BREADCRUMB (SEO + KULLANICI YOLU) ── */}
        <nav className="seo-breadcrumb" aria-label="Sayfa yolu">
          <Link href="/">Ana Sayfa</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <Link href="/sss">Sıkça Sorulan Sorular</Link>
          {faq.category && (
            <>
              <ChevronRight size={13} aria-hidden="true" />
              <span>{faq.category}</span>
            </>
          )}
        </nav>

        {/* ── BACK BUTTON ── */}
        <Link href="/sss" className="yz-detail-back-minimal">
          <ArrowLeft size={16} /> Tüm Sorulara Dön
        </Link>

        <article>
          {/* ── HEADER ── */}
          <header className="yz-detail-header-minimal">
            <h1 className="yz-detail-title-minimal">{faq.title}</h1>

            <div className="yz-detail-meta-minimal">
              <Link href="/ben-kimim" className="yz-detail-meta-item seo-author-inline">
                <UserCheck size={14} /> Psikolog Furkan Manav
              </Link>
              {faq.category && (
                <span className="yz-detail-meta-item">
                  <Tag size={14} /> {faq.category}
                </span>
              )}
              {dateStr && (
                <span className="yz-detail-meta-item">
                  <Calendar size={14} /> <time dateTime={faq.createdAt || faq.date}>{dateStr}</time>
                </span>
              )}
              <span className="yz-detail-meta-item">
                <Clock size={14} /> {readingMinutes} dk okuma
              </span>
            </div>

            {isAdmin && (
              <div className="yz-detail-admin-bar-minimal">
                <Link href={`${ADMIN_PATH}?tab=faq`} className="yz-admin-edit-btn-min">
                  <Edit3 size={14} /> Admin Panelinden Düzenle
                </Link>
              </div>
            )}
          </header>

          {/* ── KISA YANIT (ÖNE ÇIKAN ÖZET / FEATURED SNIPPET BLOĞU) ── */}
          {faq.excerpt && (
            <div className="seo-quick-answer" role="note" aria-label="Kısa Yanıt">
              <span className="seo-quick-answer-label">Kısa Yanıt</span>
              <p>{faq.excerpt}</p>
            </div>
          )}

          {/* ── COVER IMAGE ── */}
          {faq.featuredImage && (
            <div className="yz-detail-cover-minimal">
              <img src={faq.featuredImage} alt={faq.title} />
            </div>
          )}

          {/* ── CONTENT ── */}
          <div className="yz-detail-content-wrapper">
            <div
              className="yz-detail-content ql-editor-view"
              dangerouslySetInnerHTML={{ __html: safeHtml(faq.content || '') }}
            />
          </div>
        </article>

        {/* ── YAZAR / E-E-A-T BİLGİ KARTI ── */}
        <aside className="seo-author-card" aria-label="Yazar Bilgisi">
          <img
            src="/pskfurkanmanav.jpeg"
            alt="Psikolog Furkan Manav"
            className="seo-author-avatar"
          />
          <div className="seo-author-body">
            <span className="seo-author-eyebrow">Yazar ve Değerlendiren</span>
            <h2 className="seo-author-name">
              <Link href="/ben-kimim">Psikolog Furkan Manav</Link>
            </h2>
            <p className="seo-author-bio">
              Varoluşçu ve psikanalitik yaklaşımla, Çankaya&apos;da bulunan ofisimizde yüz yüze ve tüm Türkiye ile yurt dışına online yetişkin bireysel görüşmeler yürütmektedir.
            </p>
          </div>
        </aside>

        {/* ── SHARE BUTTONS ── */}
        <div className="yz-detail-share-bar">
          <span className="yz-share-label">Bu cevabı paylaş:</span>
          <div className="yz-share-actions">
            <button
              type="button"
              onClick={() =>
                window.open(
                  `https://wa.me/?text=${encodeURIComponent(faq.title + ' ' + window.location.href)}`,
                  '_blank'
                )
              }
              className="yz-share-btn wa"
              title="WhatsApp'ta Paylaş"
            >
              <MessageCircle size={18} />
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                toast.success('Bağlantı kopyalandı!');
              }}
              className="yz-share-btn copy"
              title="Bağlantıyı Kopyala"
            >
              <Link2 size={18} />
            </button>
          </div>
        </div>

        {/* ── DÖNÜŞÜM ODAKLI İLETİŞİM BLOĞU ── */}
        <section className="seo-consult-cta" aria-label="Ön Görüşme ve İletişim">
          <span className="seo-consult-eyebrow">Çankaya&apos;da Bulunan Ofisimizde Yüz Yüze ve Online</span>
          <h2 className="seo-consult-title">Aklınızdaki Soruları Birlikte Değerlendirelim</h2>
          <p className="seo-consult-desc">
            Sürece başlamadan önce 15 dakikalık ücretsiz ön görüşmede kısaca tanışabilir, ihtiyacınıza uygun görüşme planını birlikte konuşabiliriz.
          </p>
          <div className="seo-consult-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track-source="faq_detail_whatsapp"
              className="seo-cta-wa"
            >
              <MessageCircle size={17} />
              <span>WhatsApp&apos;tan Yaz — 15 Dk Ön Görüşme</span>
            </a>
            <a
              href="tel:+905078751503"
              data-track-source="faq_detail_call"
              className="seo-cta-call"
            >
              <Phone size={16} />
              <span>Hemen Ara · 0507 875 15 03</span>
            </a>
          </div>
        </section>

        {/* ── İLGİLİ SORULAR VE YAZILAR (İÇ BAĞLANTI AĞI) ── */}
        {(relatedFaqs.length > 0 || relatedArticles.length > 0) && (
          <section className="seo-related-section" aria-label="İlgili Kaynaklar">
            {relatedFaqs.length > 0 && (
              <div className="seo-related-group">
                <div className="seo-related-head">
                  <h2>İlgili Sorular</h2>
                  <Link href="/sss">Tüm Sorular</Link>
                </div>
                <div className="seo-related-grid">
                  {relatedFaqs.map((item) => (
                    <Link key={item.id} href={`/sss/${item.id}`} className="seo-related-card">
                      {item.category && <span className="seo-related-cat">{item.category}</span>}
                      <span className="seo-related-title">{item.title}</span>
                      <ArrowUpRight size={15} className="seo-related-arrow" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedArticles.length > 0 && (
              <div className="seo-related-group">
                <div className="seo-related-head">
                  <h2>Okuyabileceğiniz Yazılar</h2>
                  <Link href="/yazilarim">Tüm Yazılar</Link>
                </div>
                <div className="seo-related-grid">
                  {relatedArticles.map((item) => (
                    <Link key={item.id} href={`/yazilarim/${item.id}`} className="seo-related-card">
                      {item.category && <span className="seo-related-cat">{item.category}</span>}
                      <span className="seo-related-title">{item.title}</span>
                      <ArrowUpRight size={15} className="seo-related-arrow" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
