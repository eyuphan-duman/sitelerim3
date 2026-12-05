import { Metadata } from 'next';
import { jsonLdString } from '@/lib/sanitizeServer';
import { buildBreadcrumbSchema, buildContactPageSchema, SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'İletişim ve Randevu',
  description:
    "Psikolog Furkan Manav ile Çankaya'da bulunan ofisimizde yüz yüze veya online görüşme ve 15 dakikalık ücretsiz ön görüşme için telefon, WhatsApp ve iletişim formu.",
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
      "Çankaya'da bulunan ofisimizde yüz yüze ve online yetişkin bireysel görüşme için 15 dakikalık ücretsiz ön görüşme planlayın.",
    url: `${SITE_URL}/iletisim`,
    type: 'website',
    locale: 'tr_TR',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Psikolog Furkan Manav İletişim' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'İletişim ve Randevu | Psikolog Furkan Manav',
    description:
      "Çankaya'da bulunan ofisimizde yüz yüze ve online görüşme için 15 dakikalık ücretsiz ön görüşme planlayın.",
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
};

export default function IletisimLayout({ children }: { children: React.ReactNode }) {
  const contactSchema = buildContactPageSchema();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Ana Sayfa', path: '/' },
    { name: 'İletişim', path: '/iletisim' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
