import { jsonLdString } from '@/lib/sanitizeServer';
import { getAllArticlesServer } from '@/lib/contentServer';
import { SITE_URL } from '@/lib/seoSchema';
import YazilarimListClient from './YazilarimListClient';

export const revalidate = 300;

export default async function YazilarimPage() {
  const articles = await getAllArticlesServer();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/yazilarim#blog`,
        url: `${SITE_URL}/yazilarim`,
        name: 'Yazılarım | Psikolog Furkan Manav',
        description:
          'Psikolog Furkan Manav tarafından psikoloji, psikanaliz, varoluşçuluk ve yetişkin psikoterapisi üzerine kaleme alınan yazılar ve denemeler.',
        inLanguage: 'tr-TR',
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ItemList',
        numberOfItems: articles.length,
        itemListElement: articles.map((article, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}/yazilarim/${article.id}`,
          name: article.title,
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
            name: 'Yazılarım',
            item: `${SITE_URL}/yazilarim`,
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
      <YazilarimListClient initialArticles={articles} />
    </>
  );
}
