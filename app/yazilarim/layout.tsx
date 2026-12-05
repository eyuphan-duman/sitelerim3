import { Metadata } from 'next';
import { SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'Yazılarım',
  description:
    'Psikolog Furkan Manav tarafından psikoloji, psikanaliz, varoluşçuluk, kaygı, ilişkiler ve yetişkin psikoterapisi üzerine kaleme alınan yazılar ve incelemeler.',
  keywords: [
    'psikoloji yazıları',
    'psikolog makaleleri',
    'psikanaliz yazıları',
    'varoluşçu psikoterapi yazıları',
    'ankara psikolog',
    'psikolog furkan manav yazıları',
  ],
  alternates: {
    canonical: `${SITE_URL}/yazilarim`,
  },
  openGraph: {
    title: 'Yazılarım | Psikolog Furkan Manav',
    description:
      'Psikoloji, psikanaliz, varoluşçuluk ve insan ilişkileri üzerine derinlemesine yazılar ve incelemeler.',
    url: `${SITE_URL}/yazilarim`,
    type: 'website',
    locale: 'tr_TR',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Psikolog Furkan Manav Yazılarım' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yazılarım | Psikolog Furkan Manav',
    description: 'Psikoloji, psikanaliz ve varoluşçuluk üzerine yazılar ve incelemeler.',
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
};

export default function YazilarimLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
