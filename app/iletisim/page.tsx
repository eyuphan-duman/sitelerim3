'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ArrowUpRight, ChevronRight, Video } from 'lucide-react';
import toast from 'react-hot-toast';
import { OFFICE_NAME, OFFICE_ADDRESS, OFFICE_MAPS_URL, OFFICE_MAPS_EMBED_URL } from '@/lib/office';

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.765.46 3.488 1.332 5.006L2.128 21.87l4.982-1.306A9.957 9.957 0 0012.012 22c5.532 0 10.012-4.48 10.012-10.012C22.024 6.48 17.544 2 12.012 2zm5.46 13.654c-.26-.13-1.542-.762-1.78-.85-.238-.088-.412-.13-.586.13-.174.26-.674.85-.826 1.024-.152.174-.304.196-.564.066a7.286 7.286 0 01-2.146-1.32c-.822-.71-1.378-1.586-1.54-1.846-.162-.26-.018-.4.112-.53.118-.118.26-.304.39-.456.13-.152.174-.26.26-.434.088-.174.044-.326-.022-.456-.066-.13-.586-1.412-.804-1.934-.212-.508-.426-.438-.586-.446-.152-.008-.326-.008-.5-.008a.964.964 0 00-.694.326c-.238.26-.912.89-.912 2.172 0 1.282.934 2.52 1.064 2.694.13.174 1.836 2.802 4.444 3.896.62.26 1.106.416 1.482.532.622.194 1.188.166 1.636.1.498-.074 1.542-.63 1.76-1.24.218-.61.218-1.13.152-1.24-.066-.11-.24-.174-.5-.304z" />
  </svg>
);

const WHATSAPP_URL =
  'https://wa.me/905078751503?text=Merhaba%20Furkan%20Bey%2C%2015%20dakikal%C4%B1k%20%C3%BCcretsiz%20%C3%B6n%20g%C3%B6r%C3%BC%C5%9Fme%20ve%20psikolojik%20destek%20randevusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.';

export default function IletisimPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    sessionType: 'online' as 'online' | 'yuz-yuze',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const sessionLabel = form.sessionType === 'online' ? 'Online Görüşme' : 'Yüz Yüze Görüşme (Çankaya, Ankara)';
      const effectiveSubject = (form.subject.trim() || `${sessionLabel} Talebi`).slice(0, 200);
      const composedMessage = [
        `Görüşme Türü: ${sessionLabel}`,
        form.phone.trim() ? `Telefon: ${form.phone.trim()}` : null,
        '',
        form.message.trim(),
      ]
        .filter((line) => line !== null)
        .join('\n')
        .slice(0, 5000);

      await addDoc(collection(db, 'messages'), {
        name: form.name.trim().slice(0, 100),
        email: form.email.trim().slice(0, 200),
        subject: effectiveSubject,
        message: composedMessage,
        createdAt: serverTimestamp(),
        status: 'unread',
      });

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            sessionType: sessionLabel,
            subject: effectiveSubject,
            message: form.message.trim(),
          }),
        });
        if (!res.ok) {
          console.warn('E-posta bildirimi gönderilemedi, ancak mesaj veritabanına başarıyla kaydedildi.');
        }
      } catch (emailError) {
        console.error('E-posta API çağrısı sırasında hata oluştu:', emailError);
      }

      setSent(true);
      toast.success('Mesajınız gönderildi!');

      if (typeof window !== 'undefined' && (window as any).gtag) {
        const gtag = (window as any).gtag;
        gtag('event', 'generate_lead', {
          lead_type: 'contact_form',
          session_type: form.sessionType,
          source: 'contact_form',
          page_path: '/iletisim',
        });
        gtag('event', 'ads_conversion_Ki_i_1', {
          send_to: 'AW-18148915526',
          event_label: 'contact_form',
        });
      }

      setForm({ name: '', phone: '', email: '', sessionType: 'online', subject: '', message: '' });
    } catch (error) {
      console.error('Mesaj veritabanına kaydedilirken hata oluştu:', error);
      toast.error('Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin.');
    } finally {
      setSubmitting(false);
    }
  };

  const infos = [
    { no: '01', icon: <Phone size={16} />, label: 'Telefon ve Doğrudan Arama', val: '+90 507 875 15 03', href: 'tel:+905078751503', source: 'contact_ledger_call' },
    { no: '02', icon: <Mail size={16} />, label: 'E-posta Adresi', val: 'pskfurkan.manav@gmail.com', href: 'mailto:pskfurkan.manav@gmail.com', source: 'contact_ledger_email' },
    { no: '03', icon: <MapPin size={16} />, label: 'Yüz Yüze Görüşme Lokasyonu', val: `${OFFICE_NAME}
${OFFICE_ADDRESS}`, href: OFFICE_MAPS_URL, source: 'contact_ledger_map' },
    { no: '04', icon: <Clock size={16} />, label: 'Çalışma Saatleri', val: 'Pazartesi – Cuma: 09:00 – 18:00\nCumartesi: 10:00 – 14:00', href: undefined, source: undefined },
  ];

  return (
    <div className="ed-page">
      {/* ── ÜST KAPAK (MASTHEAD + MOBİLDE EN ÜSTTE HEMEN ARA VE WHATSAPP) ── */}
      <header className="ed-hero il-hero">
        <div className="hx-grain" aria-hidden="true" />
        <div className="hm-wrap">
          <nav className="ed-breadcrumb" aria-label="Sayfa yolu">
            <Link href="/">Ana Sayfa</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span>İletişim</span>
          </nav>
          <div className="ed-hero-bar">
            <span className="ed-hero-eyebrow">15 Dakikalık Ücretsiz Ön Görüşme · Yüz Yüze ve Online Görüşme</span>
            <span className="ed-hero-rule" aria-hidden="true" />
            <span className="ed-hero-place">Çankaya · Online</span>
          </div>

          <div className="ed-hero-grid il-hero-grid">
            <div className="il-hero-copy">
              <h1 className="ed-hero-title">İletişim</h1>
              <p className="ed-hero-sub">
                15 dakikalık ücretsiz ön görüşme planlamak veya Çankaya&apos;da bulunan ofisimizde yüz yüze ve online görüşmeler hakkında bilgi almak için hemen ulaşabilirsiniz.
              </p>
            </div>
            <div className="il-hero-cta-group" aria-label="Hızlı İletişim Butonları">
              <a
                href="tel:+905078751503"
                data-track-source="contact_hero_call"
                className="il-hero-call-btn"
              >
                <Phone size={17} strokeWidth={2} />
                <span>Hemen Ara</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-track-source="contact_hero_whatsapp"
                className="il-hero-wa-btn"
              >
                <WhatsAppIcon />
                <span>WhatsApp&apos;tan Yaz</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── İLETİŞİM GÖVDESİ (1480px 2 SÜTUN) ── */}
      <div className="hm-wrap ed-body">
        <div className="il-layout">
          {/* Sol Sütun: İletişim Fihristi ve Hızlı Arama Notu */}
          <div className="il-left">
            <div className="il-direct-box">
              <div className="il-direct-head">
                <span>15 DAKİKALIK ÜCRETSİZ ÖN GÖRÜŞME</span>
                <span>DOĞRUDAN HAT</span>
              </div>
              <h3>Ücretsiz 15 dakikalık ön görüşme ve seans planlaması</h3>
              <p>
                Görüşme sürecine başlamadan önce tanışmak ve beklentilerinizi konuşmak için <strong>15 dakikalık ücretsiz ön görüşme</strong> planlayabilirsiniz. En hızlı randevu için doğrudan arayabilir (<strong>+90 507 875 15 03</strong>) veya WhatsApp üzerinden yazabilirsiniz.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source="contact_direct_whatsapp"
                  className="il-direct-cta"
                >
                  <span>WhatsApp ile Ön Görüşme Planla</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} />
                </a>
                <a
                  href="tel:+905078751503"
                  data-track-source="contact_direct_call"
                  className="il-direct-cta"
                >
                  <span>Telefonla Hemen Ara</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} />
                </a>
              </div>
            </div>

            <div className="il-ledger">
              <div className="il-ledger-head">
                <span>İLETİŞİM BİLGİLERİ</span>
                <span>01 — 04</span>
              </div>
              {infos.map(item => (
                <div key={item.label} className="il-ledger-row">
                  <span className="il-ledger-no">{item.no}</span>
                  <div className="il-ledger-content">
                    <span className="il-ledger-label">
                      {item.icon}
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        data-track-source={item.source}
                        className="il-ledger-val is-link"
                      >
                        {item.val}
                      </a>
                    ) : (
                      <p className="il-ledger-val">{item.val}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="il-map">
              <iframe
                src={OFFICE_MAPS_EMBED_URL}
                title={`${OFFICE_NAME} konumu`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a href={OFFICE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="il-map-link" data-track-source="contact_map_directions">
                <MapPin size={15} /> Google Haritalar&apos;da aç / Yol tarifi al
              </a>
            </div>

            <div className="il-social-box">
              <span className="il-social-title">Sosyal Medya ve Dijital Kanallar</span>
              <div className="il-social-links">
                {[
                  { label: 'Instagram', icon: <InstagramIcon />, href: 'https://www.instagram.com/pskfurkanmanav/' },
                  { label: 'YouTube', icon: <YoutubeIcon />, href: 'https://www.youtube.com/@pskfurkanmanav' },
                  { label: 'LinkedIn', icon: <LinkedInIcon />, href: 'https://www.linkedin.com/in/pskfurkanmanav/' },
                ].map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="il-social-btn"
                  >
                    <span>{s.icon} {s.label}</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Sağ Sütun: Editoryal Mesaj ve Randevu Formu */}
          <div className="il-form-card">
            {sent ? (
              <div className="il-sent-box">
                <div className="il-sent-icon">
                  <CheckCircle size={28} strokeWidth={1.6} />
                </div>
                <h3>Mesajınız Kaydedildi</h3>
                <p>
                  İletiniz başarıyla alındı. En geç 24 saat içinde belirttiğiniz telefon veya e-posta üzerinden size dönüş yapılacaktır.
                </p>
                <button type="button" onClick={() => setSent(false)} className="hm-btn-outline">
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <>
                <div className="il-form-head">
                  <span className="il-form-eyebrow">Randevu ve İletişim Formu</span>
                  <h2>Ön Görüşme veya Mesaj Bırakın</h2>
                  <p>Gönderdiğiniz tüm iletilere en geç 24 saat içinde yanıt verilmektedir.</p>
                </div>

                <form onSubmit={submit} className="il-form">
                  <div>
                    <label>Görüşme Türü</label>
                    <div className="il-session-toggle" role="radiogroup" aria-label="Görüşme Türü">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={form.sessionType === 'online'}
                        onClick={() => setForm({ ...form, sessionType: 'online' })}
                        className={`il-session-opt ${form.sessionType === 'online' ? 'is-active' : ''}`}
                      >
                        <Video size={15} strokeWidth={1.8} />
                        <span>Online Görüşme</span>
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={form.sessionType === 'yuz-yuze'}
                        onClick={() => setForm({ ...form, sessionType: 'yuz-yuze' })}
                        className={`il-session-opt ${form.sessionType === 'yuz-yuze' ? 'is-active' : ''}`}
                      >
                        <MapPin size={15} strokeWidth={1.8} />
                        <span>Yüz Yüze (Çankaya Ofisimiz)</span>
                      </button>
                    </div>
                  </div>

                  <div className="il-form-row">
                    <div>
                      <label htmlFor="il-name">Adınız Soyadınız</label>
                      <input
                        id="il-name"
                        type="text"
                        className="il-input"
                        placeholder="Adınız Soyadınız"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="il-phone">Telefon Numaranız</label>
                      <input
                        id="il-phone"
                        type="tel"
                        className="il-input"
                        placeholder="05XX XXX XX XX"
                        required
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="il-form-row">
                    <div>
                      <label htmlFor="il-email">E-posta Adresiniz</label>
                      <input
                        id="il-email"
                        type="email"
                        className="il-input"
                        placeholder="ornek@mail.com"
                        required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="il-subject">Konu (Opsiyonel)</label>
                      <input
                        id="il-subject"
                        type="text"
                        className="il-input"
                        placeholder="Örn: 15 dk ön görüşme talebi"
                        value={form.subject}
                        onChange={e => setForm({ ...form, subject: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="il-message">Mesajınız</label>
                    <textarea
                      id="il-message"
                      className="il-input il-textarea"
                      placeholder="Uygun gün/saat bilginizi veya paylaşmak istediğiniz konuyu kısaca yazabilirsiniz..."
                      required
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <div className="il-form-foot">
                    <p className="il-privacy-note">
                      Gönderilen tüm iletiler mesleki gizlilik ilkeleri çerçevesinde korunur.
                    </p>
                    <button type="submit" disabled={submitting} className="hm-btn-dark il-submit-btn">
                      <Send size={14} />
                      <span>{submitting ? 'Gönderiliyor...' : 'Mesajı İlet'}</span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
