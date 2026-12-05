import { jsonLdString } from '@/lib/sanitizeServer';
import {
  countWords,
  estimateReadingTimeMinutes,
  getAllArticlesServer,
  getAllFaqsServer,
  getArticleByIdServer,
  pickRelatedItems,
  stripHtmlServer,
  toIsoDateServer,
} from '@/lib/contentServer';
import { getArticleCoverImage } from '@/lib/articleCovers';
import { SITE_URL } from '@/lib/seoSchema';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import ArticleDetailClient from './ArticleDetailClient';

export const revalidate = 300;

const DEFAULT_IMAGE = `${SITE_URL}/pskfurkanmanav.jpeg`;

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
  const resolvedParams = await params;
  const id = resolvedParams?.id;
  if (!id) return {};

  const article = await getArticleByIdServer(id);
  if (!article) return {};

  const description = article.excerpt
    ? stripHtmlServer(article.excerpt).slice(0, 160)
    : stripHtmlServer(article.content).slice(0, 160);
  const coverImage = getArticleCoverImage(article);
  const image = coverImage
    ? coverImage.startsWith('http')
      ? coverImage
      : `${SITE_URL}${coverImage}`
    : DEFAULT_IMAGE;
  const url = `${SITE_URL}/yazilarim/${id}`;
  const ogTitle = `${article.title} | Psikolog Furkan Manav`;

  return {
    title: article.title,
    description,
    keywords: [
      ...(article.category ? [article.category.toLowerCase()] : []),
      'psikolog',
      'psikoterapi',
      'psikanaliz',
      'varoluşçu psikoterapi',
      'ankara psikolog',
      'psikolog furkan manav',
    ],
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description,
      url,
      type: 'article',
      locale: 'tr_TR',
      siteName: 'Psikolog Furkan Manav',
      images: [{ url: image, width: 1200, height: 630, alt: article.title }],
      publishedTime: toIsoDateServer(article.createdAt || article.date),
      modifiedTime: toIsoDateServer(article.updatedAt || article.createdAt || article.date),
      authors: ['Psikolog Furkan Manav'],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [image],
    },
  };
}

export default async function ArticlePage({ params }: { params: any }) {
  const resolvedParams = await params;
  const id = resolvedParams?.id;

  if (!id) notFound();

  const [article, allArticles, allFaqs] = await Promise.all([
    getArticleByIdServer(id),
    getAllArticlesServer(),
    getAllFaqsServer(),
  ]);

  if (!article) {
    notFound();
  }

  const url = `${SITE_URL}/yazilarim/${id}`;
  const description = article.excerpt
    ? stripHtmlServer(article.excerpt).slice(0, 300)
    : stripHtmlServer(article.content).slice(0, 300);
  const coverImage = getArticleCoverImage(article);
  const resolvedImage = coverImage
    ? coverImage.startsWith('http')
      ? coverImage
      : `${SITE_URL}${coverImage}`
    : DEFAULT_IMAGE;
  const wordCount = countWords(article.content);
  const readingMinutes = estimateReadingTimeMinutes(article.content);

  const relatedArticles = pickRelatedItems(article, allArticles, 3).map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
  }));

  const relatedFaqs = allFaqs.slice(0, 3).map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Article', 'BlogPosting'],
        '@id': `${url}#article`,
        headline: article.title,
        description,
        image: resolvedImage,
        inLanguage: 'tr-TR',
        wordCount,
        datePublished: toIsoDateServer(article.createdAt || article.date),
        dateModified: toIsoDateServer(article.updatedAt || article.createdAt || article.date),
        articleSection: article.category || 'Psikoloji ve Psikanaliz',
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Yazılarım', item: `${SITE_URL}/yazilarim` },
          { '@type': 'ListItem', position: 3, name: article.title, item: url },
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
      <ArticleDetailClient
        id={id}
        initialArticle={article}
        readingMinutes={readingMinutes}
        relatedArticles={relatedArticles}
        relatedFaqs={relatedFaqs}
      />
    </>
  );
}
