import { jsonLdString } from '@/lib/sanitizeServer';
import { getAllFaqsServer, stripHtmlServer } from '@/lib/contentServer';
import { SITE_URL } from '@/lib/seoSchema';
import SssClient from './SssClient';

export const revalidate = 300;

export default async function SssPage() {
  const faqs = await getAllFaqsServer();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/sss#webpage`,
        url: `${SITE_URL}/sss`,
        name: 'Sıkça Sorulan Sorular | Psikolog Furkan Manav',
        description:
          'Psikoterapi süreci, psikolog seçimi, seans süreleri, kaygı, depresyon, online görüşme ve varoluşçu-psikanalitik yaklaşım hakkında sıkça sorulan soruların yanıtları.',
        inLanguage: 'tr-TR',
        isPartOf: { '@id': `${SITE_URL}/#business` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: faqs.length,
          itemListElement: faqs.map((faq, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE_URL}/sss/${faq.id}`,
            name: faq.title,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/sss#faq`,
        mainEntity: faqs.slice(0, 50).map((faq) => ({
          '@type': 'Question',
          name: faq.title,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.excerpt || stripHtmlServer(faq.content).slice(0, 350),
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Ana Sayfa',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Sıkça Sorulan Sorular',
            item: `${SITE_URL}/sss`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <SssClient initialFaqs={faqs} />
    </>
  );
}
