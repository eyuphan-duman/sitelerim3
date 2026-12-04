import { Metadata } from 'next';
import { SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'Yazılarım',
  description: 'Psikolog Furkan Manav tarafından psikoloji, psikanaliz ve varoluşçuluk üzerine kaleme alınan yazılar ve denemeler.',
  alternates: {
    canonical: `${SITE_URL}/yazilarim`,
  },
  openGraph: {
    title: 'Yazılarım | Psikolog Furkan Manav',
    description: 'Psikoloji, psikanaliz ve varoluşçuluk üzerine yazılar ve denemeler.',
    url: `${SITE_URL}/yazilarim`,
    type: 'website',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Psikolog Furkan Manav Yazılarım' }],
  },
};

export default function YazilarimLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
