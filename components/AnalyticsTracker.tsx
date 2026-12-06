'use client';

import { useEffect, Suspense } from 'react';

// Sayfa görüntüleme burada GÖNDERİLMEZ: ilk açılışta gtag('config') otomatik
// page_view gönderir, site içi geçişlerde ise GA4 Geliştirilmiş Ölçüm'ün
// "tarama geçmişine göre sayfa değişiklikleri" ayarı gönderir. Buradan ayrıca
// göndermek her sayfayı iki kez saydırıyordu.

function AnalyticsTrackerInner() {
  // Global, de-duplicated GA4 + Google Ads click tracking for Phone, WhatsApp, and Email
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a');
      if (!target || !(window as any).gtag) return;

      const href = target.getAttribute('href') || '';
      const source = target.getAttribute('data-track-source') || 'site_link';
      const currentPath = window.location.pathname;
      const gtag = (window as any).gtag;

      // Telefon araması tıklama takibi (tel:)
      if (href.startsWith('tel:')) {
        gtag('event', 'phone_call_click', {
          event_category: 'conversion',
          event_label: source,
          link_url: href,
          page_path: currentPath,
          transport_type: 'beacon',
        });
        gtag('event', 'generate_lead', {
          lead_type: 'phone_call',
          source,
          page_path: currentPath,
          transport_type: 'beacon',
        });
        gtag('event', 'ads_conversion_Ki_i_1', {
          send_to: 'AW-18148915526',
          event_label: `phone_${source}`,
          transport_type: 'beacon',
        });
        return;
      }

      // Doğrudan WhatsApp iletişim/randevu tıklama takibi (makale paylaşım linklerini hariç tutar)
      const isDirectWhatsApp =
        (href.includes('wa.me/905078751503') || href.includes('5078751503')) &&
        (href.includes('wa.me') || href.includes('whatsapp.com'));

      if (isDirectWhatsApp) {
        gtag('event', 'whatsapp_click', {
          event_category: 'conversion',
          event_label: source,
          link_url: href,
          page_path: currentPath,
          transport_type: 'beacon',
        });
        gtag('event', 'generate_lead', {
          lead_type: 'whatsapp',
          source,
          page_path: currentPath,
          transport_type: 'beacon',
        });
        gtag('event', 'ads_conversion_Ki_i_1', {
          send_to: 'AW-18148915526',
          event_label: `whatsapp_${source}`,
          transport_type: 'beacon',
        });
        return;
      }

      // E-posta tıklama takibi
      if (href.startsWith('mailto:')) {
        gtag('event', 'email_click', {
          event_category: 'engagement',
          event_label: source,
          link_url: href,
          page_path: currentPath,
          transport_type: 'beacon',
        });
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  return null;
}

export default function AnalyticsTracker() {
  return (
    <Suspense fallback={null}>
      <AnalyticsTrackerInner />
    </Suspense>
  );
}
