import { Metadata } from 'next';
import { jsonLdString } from '@/lib/sanitizeServer';
import { buildContactPageSchema, buildPersonAndBusinessGraph, SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'İletişim ve Randevu',
  description:
    "Psikolog Furkan Manav ile Ankara Çankaya'da yüz yüze veya online görüşme ve 15 dakikalık ücretsiz ön görüşme için telefon, WhatsApp ve iletişim formu.",
  keywords: [
    'psikolog randevu ankara',
    'çankaya psikolog iletişim',
    'online psikolog randevu',
    'psikolog furkan manav iletişim',
    'ücretsiz ön görüşme psikolog',
  ],
  alternates: {
    canonical: `${SITE_URL}/iletisim`,
  },
  openGraph: {
    title: 'İletişim ve Randevu | Psikolog Furkan Manav',
    description:
      "Ankara Çankaya'da yüz yüze ve online yetişkin bireysel görüşme için 15 dakikalık ücretsiz ön görüşme planlayın.",
    url: `${SITE_URL}/iletisim`,
    type: 'website',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Psikolog Furkan Manav İletişim' }],
  },
};

export default function IletisimLayout({ children }: { children: React.ReactNode }) {
  const contactSchema = buildContactPageSchema();
  const businessSchema = buildPersonAndBusinessGraph();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(businessSchema) }}
      />
      {children}
    </>
  );
}
