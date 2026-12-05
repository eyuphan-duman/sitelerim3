import { collection, getDocs, doc, getDoc, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { LOCAL_FAQ } from '@/data/local-faq';
import { LOCAL_ARTICLES } from '@/data/local-articles';
import { cleanHtml } from '@/lib/sanitizeServer';

export interface ContentFaq {
  id: string;
  title: string;
  category?: string;
  date?: string;
  createdAt?: string | null;
  updatedAt?: string | null;
  excerpt?: string;
  content: string;
  featuredImage?: string;
  keywords?: string[];
}

export interface ContentArticle {
  id: string;
  title: string;
  category?: string;
  date?: string;
  createdAt?: string | null;
  updatedAt?: string | null;
  excerpt?: string;
  content: string;
  featuredImage?: string;
  coverImage?: string;
  author?: string;
}

export function stripHtmlServer(html: string | null | undefined): string {
  return (html || '')
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function countWords(html: string | null | undefined): number {
  const text = stripHtmlServer(html);
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

export function estimateReadingTimeMinutes(html: string | null | undefined): number {
  const words = countWords(html);
  return Math.max(1, Math.round(words / 200));
}

export function toIsoDateServer(value: unknown): string | undefined {
  if (!value) return undefined;
  const d = new Date(String(value));
  return isNaN(d.getTime()) ? undefined : d.toISOString();
}

function serializeFirestoreValue(data: Record<string, any>): Record<string, any> {
  return JSON.parse(
    JSON.stringify(data, (_key, value) => {
      if (value && typeof value === 'object' && value.seconds !== undefined && value.nanoseconds !== undefined) {
        return new Date(value.seconds * 1000).toISOString();
      }
      return value;
    })
  );
}

export async function getAllFaqsServer(): Promise<ContentFaq[]> {
  let fbFaqs: ContentFaq[] = [];
  try {
    const q = query(collection(db, 'faq'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    fbFaqs = snap.docs.map((d) => {
      const serialized = serializeFirestoreValue(d.data());
      return {
        id: d.id,
        title: serialized.title || '',
        category: serialized.category || undefined,
        date: serialized.date || undefined,
        createdAt: serialized.createdAt || null,
        updatedAt: serialized.updatedAt || null,
        excerpt: serialized.excerpt || undefined,
        content: cleanHtml(serialized.content),
        featuredImage: serialized.featuredImage || undefined,
      };
    });
  } catch (err) {
    console.error('Error fetching FAQs on server:', err);
  }

  const existingIds = new Set(fbFaqs.map((f) => f.id));
  const existingTitles = new Set(fbFaqs.map((f) => f.title.trim().toLowerCase()));
  const uniqueLocal: ContentFaq[] = LOCAL_FAQ.filter(
    (l) => !existingIds.has(l.id) && !existingTitles.has(l.title.trim().toLowerCase())
  ).map((l) => ({
    ...l,
    content: cleanHtml(l.content),
  }));

  return [...fbFaqs, ...uniqueLocal].sort((a, b) => {
    const dateA = new Date(a.createdAt || a.date || 0).getTime();
    const dateB = new Date(b.createdAt || b.date || 0).getTime();
    return dateB - dateA;
  });
}

export async function getFaqByIdServer(id: string): Promise<ContentFaq | null> {
  const local = LOCAL_FAQ.find((a) => a.id === id);
  if (local) {
    return {
      ...local,
      content: cleanHtml(local.content),
    };
  }

  try {
    const docSnap = await getDoc(doc(db, 'faq', id));
    if (!docSnap.exists()) return null;

    const serialized = serializeFirestoreValue(docSnap.data());
    return {
      id: docSnap.id,
      title: serialized.title || '',
      category: serialized.category || undefined,
      date: serialized.date || undefined,
      createdAt: serialized.createdAt || null,
      updatedAt: serialized.updatedAt || null,
      excerpt: serialized.excerpt || undefined,
      content: cleanHtml(serialized.content),
      featuredImage: serialized.featuredImage || undefined,
    };
  } catch (err) {
    console.error('Error fetching FAQ entry:', err);
    return null;
  }
}

export async function getAllArticlesServer(): Promise<ContentArticle[]> {
  let fbArticles: ContentArticle[] = [];
  try {
    const q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    fbArticles = snap.docs.map((d) => {
      const serialized = serializeFirestoreValue(d.data());
      return {
        id: d.id,
        title: serialized.title || '',
        category: serialized.category || undefined,
        date: serialized.date || undefined,
        createdAt: serialized.createdAt || null,
        updatedAt: serialized.updatedAt || null,
        excerpt: serialized.excerpt || undefined,
        content: cleanHtml(serialized.content),
        featuredImage: serialized.featuredImage || undefined,
        coverImage: serialized.coverImage || undefined,
        author: serialized.author || undefined,
      };
    });
  } catch (err) {
    console.error('Error fetching articles on server:', err);
  }

  const existingIds = new Set(fbArticles.map((a) => a.id));
  const uniqueLocal: ContentArticle[] = LOCAL_ARTICLES.filter((a) => !existingIds.has(a.id)).map((a: any) => ({
    ...a,
    content: cleanHtml(a.content),
  }));

  return [...fbArticles, ...uniqueLocal].sort((a, b) => {
    const dateA = new Date(a.createdAt || a.date || 0).getTime();
    const dateB = new Date(b.createdAt || b.date || 0).getTime();
    return dateB - dateA;
  });
}

export async function getArticleByIdServer(id: string): Promise<ContentArticle | null> {
  const local = LOCAL_ARTICLES.find((a) => a.id === id);
  if (local) {
    return {
      ...(local as any),
      content: cleanHtml(local.content),
    };
  }

  try {
    const docSnap = await getDoc(doc(db, 'articles', id));
    if (!docSnap.exists()) return null;

    const serialized = serializeFirestoreValue(docSnap.data());
    return {
      id: docSnap.id,
      title: serialized.title || '',
      category: serialized.category || undefined,
      date: serialized.date || undefined,
      createdAt: serialized.createdAt || null,
      updatedAt: serialized.updatedAt || null,
      excerpt: serialized.excerpt || undefined,
      content: cleanHtml(serialized.content),
      featuredImage: serialized.featuredImage || undefined,
      coverImage: serialized.coverImage || undefined,
      author: serialized.author || undefined,
    };
  } catch (err) {
    console.error('Error fetching article:', err);
    return null;
  }
}

export function pickRelatedItems<T extends { id: string; category?: string }>(
  current: T,
  all: T[],
  limitCount: number
): T[] {
  const others = all.filter((item) => item.id !== current.id);
  const currentCat = (current.category || '').trim().toLowerCase();
  const sameCategory = currentCat
    ? others.filter((item) => (item.category || '').trim().toLowerCase() === currentCat)
    : [];
  const differentCategory = currentCat
    ? others.filter((item) => (item.category || '').trim().toLowerCase() !== currentCat)
    : others;

  return [...sameCategory, ...differentCategory].slice(0, limitCount);
}
