import { jsonLdString } from '@/lib/sanitizeServer';
import {
  countWords,
  estimateReadingTimeMinutes,
  getAllArticlesServer,
  getAllFaqsServer,
  getFaqByIdServer,
  pickRelatedItems,
  stripHtmlServer,
  toIsoDateServer,
} from '@/lib/contentServer';
import { SITE_URL } from '@/lib/seoSchema';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import FaqDetailClient from './FaqDetailClient';

export const revalidate = 300;

const DEFAULT_IMAGE = `${SITE_URL}/pskfurkanmanav.jpeg`;

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
  const resolvedParams = await params;
  const id = resolvedParams?.id;
  if (!id) return {};

  const faq = await getFaqByIdServer(id);
  if (!faq) return {};

  const description = faq.excerpt
    ? stripHtmlServer(faq.excerpt).slice(0, 160)
    : stripHtmlServer(faq.content).slice(0, 160);
  const url = `${SITE_URL}/sss/${id}`;
  const ogTitle = `${faq.title} | Psikolog Furkan Manav`;
  const image = faq.featuredImage || DEFAULT_IMAGE;

  const customKeywords = Array.isArray(faq.keywords) ? faq.keywords : [];

  return {
    title: faq.title,
    description,
    keywords: Array.from(
      new Set([
        ...customKeywords,
        faq.title.toLowerCase(),
        ...(faq.category ? [faq.category.toLowerCase()] : []),
        'psikolog',
        'ankara psikolog',
        'çankaya psikolog',
        'online psikolog',
        'psikoterapi',
        'psikolog furkan manav',
      ])
    ),
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description,
      url,
      type: 'article',
      locale: 'tr_TR',
      siteName: 'Psikolog Furkan Manav',
      images: [{ url: image, width: 1200, height: 630, alt: faq.title }],
      publishedTime: toIsoDateServer(faq.createdAt || faq.date),
      modifiedTime: toIsoDateServer(faq.updatedAt || faq.createdAt || faq.date),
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

export default async function FaqPage({ params }: { params: any }) {
  const resolvedParams = await params;
  const id = resolvedParams?.id;

  if (!id) notFound();

  const [faq, allFaqs, allArticles] = await Promise.all([
    getFaqByIdServer(id),
    getAllFaqsServer(),
    getAllArticlesServer(),
  ]);

  if (!faq) {
    notFound();
  }

  const url = `${SITE_URL}/sss/${id}`;
  const fullAnswerText = stripHtmlServer(faq.content);
  const description = faq.excerpt ? stripHtmlServer(faq.excerpt) : fullAnswerText.slice(0, 260);
  const image = faq.featuredImage || DEFAULT_IMAGE;
  const publishedIso = toIsoDateServer(faq.createdAt || faq.date);
  const modifiedIso = toIsoDateServer(faq.updatedAt || faq.createdAt || faq.date);
  const wordCount = countWords(faq.content);
  const readingMinutes = estimateReadingTimeMinutes(faq.content);

  const relatedFaqs = pickRelatedItems(faq, allFaqs, 4).map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
  }));

  const relatedArticles = allArticles.slice(0, 2).map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: faq.title,
            acceptedAnswer: {
              '@type': 'Answer',
              text: fullAnswerText,
            },
          },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: faq.title,
        description,
        image,
        inLanguage: 'tr-TR',
        wordCount,
        articleSection: faq.category || 'Sıkça Sorulan Sorular',
        keywords: Array.isArray(faq.keywords) && faq.keywords.length > 0 ? faq.keywords.join(', ') : undefined,
        datePublished: publishedIso,
        dateModified: modifiedIso,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Sıkça Sorulan Sorular', item: `${SITE_URL}/sss` },
          { '@type': 'ListItem', position: 3, name: faq.title, item: url },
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
      <FaqDetailClient
        id={id}
        initialFaq={faq}
        readingMinutes={readingMinutes}
        relatedFaqs={relatedFaqs}
        relatedArticles={relatedArticles}
      />
    </>
  );
}
