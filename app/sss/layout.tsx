import { Metadata } from 'next';
import { SITE_URL } from '@/lib/seoSchema';

export const metadata: Metadata = {
  title: 'Sıkça Sorulan Sorular',
  description:
    'Psikoterapi süreci, psikolog seçimi, seans süreleri, kaygı, depresyon, online görüşme, varoluşçu ve psikanalitik yaklaşım hakkında sıkça sorulan soruların açık yanıtları.',
  keywords: [
    'psikolog sıkça sorulan sorular',
    'terapi hakkında sorular',
    'terapi bağımlılık yapar mı',
    'psikoloğa ne zaman gidilmeli',
    'online psikolog',
    'psikoterapi süresi',
    'varoluşçu psikoterapi',
    'ankara psikolog',
    'çankaya psikolog',
    'psikolog furkan manav sss',
  ],
  alternates: {
    canonical: `${SITE_URL}/sss`,
  },
  openGraph: {
    title: 'Sıkça Sorulan Sorular | Psikolog Furkan Manav',
    description: 'Psikolojik destek ve görüşme süreci hakkında en çok merak edilen sorular ve net yanıtları.',
    url: `${SITE_URL}/sss`,
    type: 'website',
    locale: 'tr_TR',
    images: [
      {
        url: `${SITE_URL}/pskfurkanmanav.jpeg`,
        width: 1200,
        height: 630,
        alt: 'Psikolog Furkan Manav - Sıkça Sorulan Sorular',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sıkça Sorulan Sorular | Psikolog Furkan Manav',
    description: 'Psikolojik destek ve görüşme süreci hakkında sıkça sorulan sorular.',
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
};

export default function SssLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
