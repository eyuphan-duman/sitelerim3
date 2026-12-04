import { Metadata } from 'next';
import BenKimimClient from './BenKimimClient';
import { jsonLdString } from '@/lib/sanitizeServer';
import { buildPersonAndBusinessGraph, buildProfilePageSchema, SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'Hakkımda',
  description:
    "Psikolog Furkan Manav kimdir? Eğitimi, varoluşçu ve psikanalitik yaklaşımı, çalışma alanları ve Ankara Çankaya ile online görüşme süreci hakkında detaylı bilgi.",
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
      "Psikolog Furkan Manav'ın eğitimi, varoluşçu ve psikanalitik yaklaşımı ve Ankara Çankaya ile online yetişkin bireysel görüşme süreci.",
    url: `${SITE_URL}/ben-kimim`,
    type: 'profile',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Psikolog Furkan Manav' }],
  },
};

export default function BenKimimPage() {
  const profileSchema = buildProfilePageSchema();
  const personBusinessSchema = buildPersonAndBusinessGraph();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(profileSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(personBusinessSchema) }}
      />
      <BenKimimClient />
    </>
  );
}
