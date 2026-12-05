import { Metadata } from 'next';
import { jsonLdString } from '@/lib/sanitizeServer';
import { buildVideosGraphSchema, CORE_VIDEO_CATALOG, SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'Videolarım',
  description:
    'Psikolog Furkan Manav ile kaygı, ilişkiler, bilinçdışı ve varoluşsal meseleler üzerine kısa psikoloji ve psikanaliz videoları.',
  keywords: [
    'psikoloji videoları',
    'psikanaliz videoları',
    'psikolog furkan manav videolar',
    'kısa psikoloji anlatımları',
    'ankara psikolog',
  ],
  alternates: {
    canonical: `${SITE_URL}/videolarim`,
  },
  openGraph: {
    title: 'Videolarım | Psikolog Furkan Manav',
    description: 'Psikoloji, ilişkiler ve terapi süreci üzerine kısa video anlatımları.',
    url: `${SITE_URL}/videolarim`,
    type: 'website',
    locale: 'tr_TR',
    images: [{ url: `${SITE_URL}/video-covers/ueOW9XED0DA.jpg`, width: 1080, height: 1920, alt: 'Psikolog Furkan Manav Videolarım' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Videolarım | Psikolog Furkan Manav',
    description: 'Psikoloji, ilişkiler ve terapi süreci üzerine kısa video anlatımları.',
    images: [`${SITE_URL}/video-covers/ueOW9XED0DA.jpg`],
  },
};

export default function VideolarimLayout({ children }: { children: React.ReactNode }) {
  const videosSchema = buildVideosGraphSchema(CORE_VIDEO_CATALOG);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(videosSchema) }}
      />
      {children}
    </>
  );
}
