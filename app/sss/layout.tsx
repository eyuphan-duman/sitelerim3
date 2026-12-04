import { Metadata } from 'next';
import { jsonLdString } from '@/lib/sanitizeServer';
import { buildFaqPageSchema, CORE_FAQ_ITEMS, SITE_URL } from '@/lib/seoSchema';
import { LOCAL_FAQ } from '@/data/local-faq';

const stripHtml = (html: string) =>
  html
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const metadata: Metadata = {
  title: 'Sıkça Sorulan Sorular',
  description:
    'Psikoterapi süreci, psikolog seçimi, seans süreleri, kaygı, depresyon, online görüşme, varoluşçu yaklaşım ve etik kurallar hakkında sıkça sorulan soruların yanıtları.',
  keywords: [
    'psikolog sıkça sorulan sorular',
    'terapi hakkında sorular',
    'online psikolog',
    'psikoterapi süresi',
    'varoluşçu psikoterapi',
    'ankara psikolog',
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
  const extraFaqItems = LOCAL_FAQ.slice(0, 15).map((item) => ({
    question: item.title,
    answer: item.excerpt || stripHtml(item.content || '').slice(0, 400),
  }));
  const faqSchema = buildFaqPageSchema([...CORE_FAQ_ITEMS, ...extraFaqItems]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqSchema) }}
      />
      {children}
    </>
  );
}
