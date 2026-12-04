import { Metadata } from 'next';
import { SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'Videolarım',
  description: 'Psikolog Furkan Manav ile kaygı, ilişkiler, bilinçdışı ve varoluşsal meseleler üzerine kısa psikoloji videoları.',
  alternates: {
    canonical: `${SITE_URL}/videolarim`,
  },
  openGraph: {
    title: 'Videolarım | Psikolog Furkan Manav',
    description: 'Psikoloji, ilişkiler ve terapi süreci üzerine kısa video anlatımları.',
    url: `${SITE_URL}/videolarim`,
    type: 'website',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Psikolog Furkan Manav Videolarım' }],
  },
};

export default function VideolarimLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
