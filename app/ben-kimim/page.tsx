import { Metadata } from 'next';
import BenKimimClient from './BenKimimClient';
import { jsonLdString } from '@/lib/sanitizeServer';
import { buildBreadcrumbSchema, buildProfilePageSchema, SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'Hakkımda',
  description:
    "Psikolog Furkan Manav kimdir? Varoluşçu ve psikanalitik yaklaşımı, çalışma alanları ve Çankaya'da bulunan ofisimizde yüz yüze ile online görüşme süreci hakkında detaylı bilgi.",
  keywords: [
    'psikolog furkan manav',
    'furkan manav kimdir',
    'ankara psikolog',
    'çankaya psikolog',
    'online psikolog',
    'varoluşçu psikoterapi',
  ],
  alternates: {
    canonical: `${SITE_URL}/ben-kimim`,
  },
  openGraph: {
    title: 'Hakkımda | Psikolog Furkan Manav',
    description:
      "Psikolog Furkan Manav'ın varoluşçu ve psikanalitik yaklaşımı ve Ankara Çankaya ile online yetişkin bireysel görüşme süreci.",
    url: `${SITE_URL}/ben-kimim`,
    type: 'profile',
    locale: 'tr_TR',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Psikolog Furkan Manav' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hakkımda | Psikolog Furkan Manav',
    description:
      "Psikolog Furkan Manav'ın varoluşçu ve psikanalitik yaklaşımı ve yetişkin bireysel görüşme süreci.",
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
};

export default function BenKimimPage() {
  const profileSchema = buildProfilePageSchema();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Ana Sayfa', path: '/' },
    { name: 'Hakkımda', path: '/ben-kimim' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(profileSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbSchema) }}
      />
      <BenKimimClient />
    </>
  );
}
