'use client';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, Heart, MessageCircle, ChevronLeft, ChevronRight, CheckCircle2, Phone, MapPin,
  Volume2, VolumeX, Lock, Clock, Calendar, ShieldCheck, Video, Wallet, Quote, User, Play,
} from 'lucide-react';
import { collection, query, orderBy, limit, getDocs, getDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { LOCAL_ARTICLES } from '@/data/local-articles';
import { getArticleCoverImage } from '@/lib/articleCovers';
import { QUOTES } from '@/data/quotes';
import { DEFAULT_HERO_SETTINGS, DEFAULT_HERO_WHATSAPP_URL, HeroSettings } from '@/lib/heroSettings';
import { DEFAULT_ABOUT_SETTINGS, AboutSettings } from '@/lib/aboutSettings';
import { OFFICE_NAME, OFFICE_ADDRESS, OFFICE_MAPS_URL } from '@/lib/office';

const YOUTUBE_SHORTS = [
  { id: 'ueOW9XED0DA', title: "İNSAN FARK EDEMEDİĞİ TEKRARI KADERİ ZANNEDER.", youtubeId: 'ueOW9XED0DA' },
  { id: 'vMqVipY7zVM', title: "MODERN DÜNYANIN GETİRDİĞİ PSİKOLOJİ EKOLLERİ", youtubeId: 'vMqVipY7zVM' },
  { id: 'qrttUFp0eEg', title: "DUYU HASSASİYETİ", youtubeId: 'qrttUFp0eEg' },
  { id: 'O7tneYILgkQ', title: "KAPALI HAVANIN PSİKOLOJİMİZE ETKİSİ", youtubeId: 'O7tneYILgkQ' },
  { id: '6fmxBmSzsDM', title: "TERAPİNİN ESAS BELİRLEYİCİSİ", youtubeId: '6fmxBmSzsDM' },
  { id: 'ABmIev4nIkg', title: "MİTOMANİ", youtubeId: 'ABmIev4nIkg' },
  { id: 'h6QcOFJXhEk', title: "İYİLEŞMEK, YÜZLEŞMENİN YAN ETKİSİDİR.", youtubeId: 'h6QcOFJXhEk' },
  { id: 'MqNcDuOdAN4', title: "PSİKANALİZ VE TEDAVİ?", youtubeId: 'MqNcDuOdAN4' },
  { id: 'mwlGa5M92hQ', title: "SINIRDA BAĞLANMA", youtubeId: 'mwlGa5M92hQ' },
  { id: 'AIDZ4MFxPhQ', title: "İLK BAŞKA", youtubeId: 'AIDZ4MFxPhQ' },
  { id: '3f2Z7V_uaH8', title: "DUYGUSAL YEME", youtubeId: '3f2Z7V_uaH8' },
  { id: '4PL2GaHwm5E', title: "KAYGI ÖZGÜRLÜĞÜN BAŞ DÖNMESİDİR.", youtubeId: '4PL2GaHwm5E' },
  { id: 'AutXH_X1_bQ', title: "YAPAY ZEKADAN TERAPİST OLUR MU?", youtubeId: 'AutXH_X1_bQ' },
  { id: '0IOo2TBCFIo', title: "TRAVMASIZ ÇOCUKLUK MÜMKÜN MÜ?", youtubeId: '0IOo2TBCFIo' },
  { id: '0ZGO5Z6kMWM', title: "MANİPULASYON", youtubeId: '0ZGO5Z6kMWM' },
  { id: 'N7NxQbUArsM', title: "PASİF AGRESİF", youtubeId: 'N7NxQbUArsM' },
  { id: '6iWdKTNOWJU', title: "AKTARIM", youtubeId: '6iWdKTNOWJU' },
  { id: 'kEDKyzGEWt4', title: "İLİŞKİ DÖNGÜSÜ", youtubeId: 'kEDKyzGEWt4' },
  { id: '-Z1pEXOcyt8', title: "AŞIRI İSTEMEK", youtubeId: '-Z1pEXOcyt8' },
  { id: 'k4Vvc95RO-o', title: "İNSANI BASTIRDIKLARI YÖNETİR", youtubeId: 'k4Vvc95RO-o' },
  { id: 'Y5GIkYguVv8', title: "NASIL MUTLU OLURUZ ?", youtubeId: 'Y5GIkYguVv8' },
  { id: '0rFsbd7v3Do', title: "OVERTHİNKİNG", youtubeId: '0rFsbd7v3Do' },
  { id: 'GXtl4K1_ARM', title: "SERBEST ÇAĞRIŞIM", youtubeId: 'GXtl4K1_ARM' },
  { id: 'ylLFvU5j9Kk', title: "HAYATIN BİR ANLAMI VAR MIDIR ?", youtubeId: 'ylLFvU5j9Kk' },
  { id: 'Y8in1KIUceg', title: "BİLİNÇ DIŞI", youtubeId: 'Y8in1KIUceg' },
  { id: '5RqlJYyZB_E', title: "PARADOKSAL NİYET", youtubeId: '5RqlJYyZB_E' }
];

const PHONE_DISPLAY = '0507 875 15 03';
const PHONE_HREF = 'tel:+905078751503';
const WA_BASE = 'https://wa.me/905078751503?text=';

const stripHtml = (html: string) =>
  html
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

const truncateText = (text: string, max: number) => {
  if (text.length <= max) return text;
  const sub = text.slice(0, max);
  const lastSpace = sub.lastIndexOf(' ');
  return (lastSpace === -1 ? sub : sub.slice(0, lastSpace)) + '...';
};

const HERO_SCHOOLS = [
  { label: 'Varoluşçu Psikoterapi', slug: 'varoluscu_psikoterapi' },
  { label: 'Psikanalitik Psikoterapi', slug: 'psikanalitik_psikoterapi' },
];

const HERO_TOPICS = [
  { label: 'Anksiyete, Kaygı ve Panik Hali', slug: 'kaygi_panik' },
  { label: 'Depresyon ve Anlam Kaybı', slug: 'depresyon_anlam' },
  { label: 'İlişki ve Bağlanma Sorunları', slug: 'iliski_baglanma' },
  { label: 'Travma ve TSSB', slug: 'travma_tssb' },
  { label: 'Kayıp ve Yas Süreçleri', slug: 'kayip_yas' },
  { label: 'Psikosomatik (Bedensel) Belirtiler', slug: 'psikosomatik' },
  { label: 'Stres ve Tükenmişlik', slug: 'stres_tukenmislik' },
  { label: 'Anlam ve Yön Arayışı', slug: 'anlam_yon' },
  { label: 'Benlik ve Sınır Koyma', slug: 'benlik_sinir' },
  { label: 'Duygusal Yeme Süreçleri', slug: 'duygusal_yeme' },
];

const PROCESS_STEPS = [
  {
    title: '15 Dakikalık Ücretsiz Ön Görüşme',
    desc: 'Telefonda veya görüntülü olarak kısaca tanışır, ihtiyacınızı dinler ve aklınızdaki soruları yanıtlarım. Hiçbir başlama zorunluluğu yoktur.',
    icon: Clock,
  },
  {
    title: 'Size Uygun Plan',
    desc: "Görüşme sıklığını, seans süresini (45 dakika) ve size en rahat gelen formatı — online ya da Çankaya'da bulunan ofisimizde yüz yüze — birlikte belirleriz.",
    icon: Calendar,
  },
  {
    title: 'Düzenli ve Gizli Görüşme Süreci',
    desc: 'Tam gizlilik ve etik ilkeler çerçevesinde kendi hızınızda ilerlersiniz.',
    icon: ShieldCheck,
  },
];

const PROFILE_TABS = [
  { id: 'hakkimda', label: 'Hakkımda' },
  { id: 'calisma-alanlari', label: 'Çalışma Alanları' },
  { id: 'gorusme-bicimi', label: 'Görüşme ve Adres' },
  { id: 'surec', label: 'Süreç' },
  { id: 'tanitim', label: 'Video' },
  { id: 'yazilar', label: 'Yazılar' },
  { id: 'home-faq-title', label: 'SSS' },
];

const SERVICES = [
  { id: 'intro', label: 'Ücretsiz Ön Görüşme', meta: '15 dk · Ücretsiz', msg: '15 dakikalık ücretsiz ön görüşme' },
  { id: 'session', label: 'Bireysel Görüşme', meta: '45 dk · Yetişkin', msg: '45 dakikalık bireysel görüşme' },
] as const;

const DAY_PREFS = [
  { id: 'hafta-ici', label: 'Hafta içi' },
  { id: 'hafta-sonu', label: 'Hafta sonu' },
] as const;

const TIME_PREFS = [
  { id: 'sabah', label: 'Sabah' },
  { id: 'ogle', label: 'Öğlen' },
  { id: 'aksam', label: 'Akşam' },
] as const;

const WhatsAppIcon = ({ size = 17 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.765.46 3.488 1.332 5.006L2.128 21.87l4.982-1.306A9.957 9.957 0 0012.012 22c5.532 0 10.012-4.48 10.012-10.012C22.024 6.48 17.544 2 12.012 2zm5.46 13.654c-.26-.13-1.542-.762-1.78-.85-.238-.088-.412-.13-.586.13-.174.26-.674.85-.826 1.024-.152.174-.304.196-.564.066a7.286 7.286 0 01-2.146-1.32c-.822-.71-1.378-1.586-1.54-1.846-.162-.26-.018-.4.112-.53.118-.118.26-.304.39-.456.13-.152.174-.26.26-.434.088-.174.044-.326-.022-.456-.066-.13-.586-1.412-.804-1.934-.212-.508-.426-.438-.586-.446-.152-.008-.326-.008-.5-.008a.964.964 0 00-.694.326c-.238.26-.912.89-.912 2.172 0 1.282.934 2.52 1.064 2.694.13.174 1.836 2.802 4.444 3.896.62.26 1.106.416 1.482.532.622.194 1.188.166 1.636.1.498-.074 1.542-.63 1.76-1.24.218-.61.218-1.13.152-1.24-.066-.11-.24-.174-.5-.304z" />
  </svg>
);

interface HomeClientProps {
  initialArticles?: any[];
}

export default function HomeClient({ initialArticles = [] }: HomeClientProps) {
  const [latestArticles, setLatestArticles] = useState<any[]>(initialArticles);
  const articlesCarouselRef = useRef<HTMLDivElement>(null);
  const [dailyQuote, setDailyQuote] = useState(QUOTES[0]);
  const [randomVideos, setRandomVideos] = useState<any[]>(() => YOUTUBE_SHORTS.slice(0, 4));
  const [forumPosts, setForumPosts] = useState<any[]>([]);

  // Kapak içeriği ve hakkımda (yönetim panelinden düzenlenir)
  const [heroSettings, setHeroSettings] = useState<HeroSettings>(DEFAULT_HERO_SETTINGS);
  const [aboutSettings, setAboutSettings] = useState<AboutSettings>(DEFAULT_ABOUT_SETTINGS);

  // Tanıtım videosu
  const [isHeroMuted, setIsHeroMuted] = useState(true);
  const introVideoRef = useRef<HTMLVideoElement>(null);

  // Görüşme talebi kartı
  const [sessionMode, setSessionMode] = useState<'face' | 'online'>('face');
  const [service, setService] = useState<(typeof SERVICES)[number]['id']>('intro');
  const [dayPref, setDayPref] = useState<string | null>(null);
  const [timePref, setTimePref] = useState<string | null>(null);

  // Profil sekmeleri
  const [activeTab, setActiveTab] = useState<string>(PROFILE_TABS[0].id);
  const tabsTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getDoc(doc(db, 'settings', 'hero'))
      .then((snap) => {
        if (!snap.exists()) return;
        const data = snap.data();
        if (Number(data?.version) >= 2) {
          setHeroSettings((prev) => ({
            ...prev,
            ...data,
            slide1: { ...prev.slide1, ...(data.slide1 || {}) },
            slide2: { ...prev.slide2, ...(data.slide2 || {}) },
          }));
        }
      })
      .catch((err) => console.warn('Hero settings fetch notice:', err));

    getDoc(doc(db, 'settings', 'about'))
      .then((snap) => {
        if (snap.exists()) setAboutSettings((prev) => ({ ...prev, ...snap.data() }));
      })
      .catch((err) => console.warn('About settings fetch notice:', err));
  }, []);

  // Tanıtım videosu yalnızca ekranda görünürken oynar (mobil veri ve pil dostu)
  useEffect(() => {
    const vid = introVideoRef.current;
    if (!vid || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) vid.play().catch(() => {});
        else vid.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(vid);
    return () => io.disconnect();
  }, []);

  const toggleHeroSound = () => {
    const vid = introVideoRef.current;
    const nextMuted = !isHeroMuted;
    setIsHeroMuted(nextMuted);
    if (vid) {
      vid.muted = nextMuted;
      if (vid.paused) vid.play().catch(() => {});
    }
  };

  // Sekmelerde etkin bölümü kaydırmaya göre işaretle
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = PROFILE_TABS[0].id;
      for (const t of PROFILE_TABS) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top <= 180) current = t.id;
      }
      setActiveTab(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Mobilde etkin sekme yatay şeritte görünür kalsın
  useEffect(() => {
    const track = tabsTrackRef.current;
    const active = track?.querySelector<HTMLElement>('a.is-active');
    if (!track || !active) return;
    const left = active.offsetLeft - 12;
    if (left < track.scrollLeft || active.offsetLeft + active.offsetWidth > track.scrollLeft + track.clientWidth) {
      track.scrollTo({ left, behavior: 'smooth' });
    }
  }, [activeTab]);

  const whatsappIntroUrl = DEFAULT_HERO_WHATSAPP_URL;
  const whatsappFeeUrl =
    'https://wa.me/905078751503?text=Merhaba%20Furkan%20Bey%2C%20seans%20%C3%BCcreti%20ve%20m%C3%BCsait%20randevu%20saatleri%20hakk%C4%B1nda%20bilgi%20alabilir%20miyim%3F';
  const buildSchoolWhatsAppUrl = (school: string) =>
    `${WA_BASE}${encodeURIComponent(
      `Merhaba Furkan Bey, "${school}" yaklaşımı ile 15 dakikalık ücretsiz ön görüşme ve uygun saatler hakkında bilgi almak istiyorum.`
    )}`;
  const buildTopicWhatsAppUrl = (topic: string) =>
    `${WA_BASE}${encodeURIComponent(
      `Merhaba Furkan Bey, "${topic}" konusu üzerine 15 dakikalık ücretsiz ön görüşme ve uygun saatler hakkında bilgi almak istiyorum.`
    )}`;

  const bookingUrl = useMemo(() => {
    const svc = SERVICES.find((s) => s.id === service) || SERVICES[0];
    const modeText = sessionMode === 'face' ? "Çankaya'daki ofisinizde yüz yüze" : 'online (görüntülü)';
    const prefs = [
      DAY_PREFS.find((d) => d.id === dayPref)?.label,
      TIME_PREFS.find((t) => t.id === timePref)?.label,
    ].filter(Boolean);
    const prefText = prefs.length ? ` Benim için uygun zaman: ${prefs.join(', ').toLocaleLowerCase('tr-TR')}.` : '';
    return `${WA_BASE}${encodeURIComponent(
      `Merhaba Furkan Bey, ${modeText} ${svc.msg} için randevu talep etmek istiyorum.${prefText}`
    )}`;
  }, [service, sessionMode, dayPref, timePref]);

  const scrollArticles = (direction: 'left' | 'right') => {
    const el = articlesCarouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const amount = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth * 0.35;
    el.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  useEffect(() => {
    // Varsayılan olarak en son yüklenen 4 video, ardından kanaldan canlı liste
    fetch('/api/youtube-shorts')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data?.shorts) && data.shorts.length >= 4) setRandomVideos(data.shorts.slice(0, 4));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const getDailyQuote = () => {
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const day = Math.floor((now.getTime() - start.getTime()) / 86400000);
      return QUOTES[day % QUOTES.length];
    };
    setDailyQuote(getDailyQuote());
    const interval = setInterval(() => setDailyQuote(getDailyQuote()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    getDocs(query(collection(db, 'forum'), orderBy('createdAt', 'desc'), limit(15)))
      .then(async (snap) => {
        const posts = snap.docs
          .map((d) => ({ id: d.id, ...d.data() } as any))
          .filter((p) => !p.isRepost && p.body)
          .slice(0, 3);
        // Psikolog rozeti ve güncel fotoğraf yazarın profilinden gelir
        const authors = await Promise.all(
          [...new Set(posts.map((p) => p.uid).filter(Boolean))].map((uid) => getDoc(doc(db, 'users', uid)).catch(() => null))
        );
        const byUid: Record<string, any> = {};
        authors.forEach((a) => { if (a?.exists()) byUid[a.id] = a.data(); });
        setForumPosts(posts
          .filter((p) => { const u = byUid[p.uid]; return !(u?.isBanned || u?.isFrozen || u?.isDeleted || u?.isPrivate); })
          .map((p) => {
            const u = byUid[p.uid] || {};
            const psych = !u.hideBadge && Boolean(p.authorIsPsychologist || (u.isPsychologist && (u.psychologistStatus === 'approved' || !u.psychologistStatus)) || u.role === 'psychologist');
            return { ...p, authorPhotoURL: u.photoURL || p.authorPhotoURL, authorIsPsychologist: psych };
          }));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    getDocs(query(collection(db, 'articles'), orderBy('createdAt', 'desc'), limit(15)))
      .then((snap) => {
        const fbArticles = snap.docs.map((d) => {
          const data = d.data();
          return { id: d.id, ...data, createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : (data.createdAt || null) };
        });
        const combined = [...fbArticles, ...LOCAL_ARTICLES]
          .sort((a: any, b: any) => new Date(b.createdAt || b.date || 0).getTime() - new Date(a.createdAt || a.date || 0).getTime())
          .slice(0, 8);
        setLatestArticles(combined);
      })
      .catch((e) => console.error('Error fetching latest articles:', e));
  }, []);

  const portrait = heroSettings.slide1.bgImage || '/pskfurkanmanav.jpeg';
  const quoteText = aboutSettings.quote ? aboutSettings.quote.replace(/^["“”']+|["“”']+$/g, '') : '';

  return (
    <div className="fm-home">
      {/* ══════════════════ PROFİL ══════════════════ */}
      <section className="fm-profile-shell" aria-label="Psikolog Furkan Manav profili">
        <div className="fm-wrap">
          <nav className="fm-crumbs" aria-label="Konum">
            <span>Psikolog</span>
            <ChevronRight size={13} aria-hidden="true" />
            <span>Ankara</span>
            <ChevronRight size={13} aria-hidden="true" />
            <span>Çankaya &amp; Online</span>
            <ChevronRight size={13} aria-hidden="true" />
            <strong>Furkan Manav</strong>
          </nav>

          <div className="fm-layout">
            {/* ── PROFİL KARTI ── */}
            <div className="fm-area-profile">
              <article className="fm-card fm-id-card">
                <div className="fm-portrait">
                  <Image
                    src={portrait}
                    alt="Psikolog Furkan Manav"
                    fill
                    priority
                    sizes="(max-width: 760px) 100vw, 300px"
                    className="fm-portrait-img"
                  />
                  <span className="fm-portrait-tag">
                    <span className="fm-dot" aria-hidden="true" />
                    15 dk ücretsiz ön görüşme
                  </span>
                </div>

                <div className="fm-id-body">
                  <span className="fm-eyebrow">Yetişkin Bireysel Psikolojik Destek</span>
                  <h1 className="fm-name">Psikolog Furkan Manav</h1>
                  <p className="fm-title">Varoluşçu ve Psikanalitik Yaklaşım</p>

                  <p className="fm-specs">
                    Kaygı ve panik · Depresyon · İlişki ve bağlanma · Travma · Yas{' '}
                    <a href="#calisma-alanlari" className="fm-specs-more">tümü</a>
                  </p>

                  <ul className="fm-facts" aria-label="Temel bilgiler">
                    <li><MapPin size={15} strokeWidth={1.9} /><span>Çankaya, Ankara · Online</span></li>
                    <li><Clock size={15} strokeWidth={1.9} /><span>45 dakika seans</span></li>
                    <li><Lock size={15} strokeWidth={1.9} /><span>%100 gizlilik</span></li>
                  </ul>

                  <div className="fm-actions">
                    <a
                      href={whatsappIntroUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-source="hero_primary_whatsapp"
                      className="fm-btn fm-btn-primary fm-btn-wide"
                    >
                      <Calendar size={17} strokeWidth={2} />
                      <span>Ücretsiz Ön Görüşme Planla</span>
                    </a>
                    <a href={PHONE_HREF} data-track-source="hero_primary_call" className="fm-btn fm-btn-soft">
                      <Phone size={16} strokeWidth={2} />
                      <span>{PHONE_DISPLAY}</span>
                    </a>
                    <a
                      href={whatsappIntroUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-source="hero_secondary_whatsapp"
                      className="fm-btn fm-btn-wa"
                    >
                      <WhatsAppIcon />
                      <span>WhatsApp</span>
                    </a>
                    <Link href="/iletisim" className="fm-btn fm-btn-soft">
                      <MessageCircle size={16} strokeWidth={1.9} />
                      <span>Soru Sor</span>
                    </Link>
                    <a
                      href={whatsappFeeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-source="hero_fee_inquiry_whatsapp"
                      className="fm-btn fm-btn-soft"
                    >
                      <Wallet size={16} strokeWidth={1.9} />
                      <span>Ücret Öğren</span>
                    </a>
                  </div>
                </div>
              </article>

              <div className="fm-card fm-note">
                <Quote size={18} strokeWidth={1.8} aria-hidden="true" className="fm-note-icon" />
                <p>
                  Nereden başlayacağınızı bilmiyorsanız tek başınıza çözmek zorunda değilsiniz. Karar vermeden önce{' '}
                  <strong>15 dakikalık ücretsiz ön görüşmede</strong> tanışabilir, sürecin size uygun olup olmadığına birlikte bakabiliriz.
                </p>
              </div>
            </div>

            {/* ── GÖRÜŞME TALEBİ KARTI (MASAÜSTÜNDE SAĞDA SABİT) ── */}
            <aside className="fm-area-side" aria-label="Görüşme talebi">
              <div className="fm-side-sticky">
                <div className="fm-card fm-book">
                  <div className="fm-book-head">
                    <h2>Görüşme Talebi Oluştur</h2>
                    <p>Ücretsiz · Başlama zorunluluğu yok</p>
                  </div>

                  <div className="fm-seg" role="tablist" aria-label="Görüşme türü">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={sessionMode === 'face'}
                      className={sessionMode === 'face' ? 'is-on' : ''}
                      onClick={() => setSessionMode('face')}
                    >
                      <MapPin size={15} strokeWidth={1.9} />
                      Yüz yüze
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={sessionMode === 'online'}
                      className={sessionMode === 'online' ? 'is-on' : ''}
                      onClick={() => setSessionMode('online')}
                    >
                      <Video size={15} strokeWidth={1.9} />
                      Online
                    </button>
                  </div>

                  <ol className="fm-steps">
                    <li className="is-done">
                      <span className="fm-step-mark" aria-hidden="true"><CheckCircle2 size={18} strokeWidth={2} /></span>
                      <div>
                        <span className="fm-step-label">{sessionMode === 'face' ? 'Adres' : 'Bağlantı'}</span>
                        {sessionMode === 'face' ? (
                          <>
                            <strong>Çukurambar, Çankaya</strong>
                            <small>
                              <a href={OFFICE_MAPS_URL} target="_blank" rel="noopener noreferrer" data-track-source="home_hero_map">Kiron Psikolojik Danışmanlık Merkezi · Haritada aç</a>
                            </small>
                          </>
                        ) : (
                          <>
                            <strong>Görüntülü görüşme</strong>
                            <small>Tüm Türkiye ve yurt dışından · Kayıt alınmaz</small>
                          </>
                        )}
                      </div>
                    </li>

                    <li className="is-done">
                      <span className="fm-step-mark" aria-hidden="true"><CheckCircle2 size={18} strokeWidth={2} /></span>
                      <div>
                        <span className="fm-step-label">Hizmet</span>
                        <div className="fm-svc" role="radiogroup" aria-label="Hizmet">
                          {SERVICES.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              role="radio"
                              aria-checked={service === s.id}
                              className={service === s.id ? 'is-on' : ''}
                              onClick={() => setService(s.id)}
                            >
                              <strong>{s.label}</strong>
                              <small>{s.meta}</small>
                            </button>
                          ))}
                        </div>
                      </div>
                    </li>

                    <li className={dayPref || timePref ? 'is-done' : ''}>
                      <span className="fm-step-mark" aria-hidden="true"><CheckCircle2 size={18} strokeWidth={2} /></span>
                      <div>
                        <span className="fm-step-label">Size uygun zaman <em>(isteğe bağlı)</em></span>
                        <div className="fm-slots" role="group" aria-label="Gün tercihi">
                          {DAY_PREFS.map((d) => (
                            <button
                              key={d.id}
                              type="button"
                              aria-pressed={dayPref === d.id}
                              className={dayPref === d.id ? 'is-on' : ''}
                              onClick={() => setDayPref(dayPref === d.id ? null : d.id)}
                            >
                              {d.label}
                            </button>
                          ))}
                        </div>
                        <div className="fm-slots fm-slots-3" role="group" aria-label="Saat tercihi">
                          {TIME_PREFS.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              aria-pressed={timePref === t.id}
                              className={timePref === t.id ? 'is-on' : ''}
                              onClick={() => setTimePref(timePref === t.id ? null : t.id)}
                            >
                              {t.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </li>
                  </ol>

                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-source="sidebar_whatsapp"
                    className="fm-btn fm-btn-wa fm-btn-block"
                  >
                    <WhatsAppIcon />
                    <span>WhatsApp ile Talep Gönder</span>
                  </a>
                  <a href={PHONE_HREF} data-track-source="sidebar_call" className="fm-book-call">
                    <Phone size={15} strokeWidth={2} />
                    <span>ya da hemen arayın · <strong>{PHONE_DISPLAY}</strong></span>
                  </a>
                  <p className="fm-book-foot">
                    Talebiniz hazır bir mesaj olarak açılır; size en kısa sürede dönüş yapılarak uygun saat netleştirilir.
                  </p>
                </div>
              </div>
            </aside>

            {/* ── SEKMELER VE BÖLÜMLER ── */}
            <div className="fm-area-content">
              <nav className="fm-tabs" aria-label="Profil bölümleri">
                <div className="fm-tabs-track" ref={tabsTrackRef}>
                  {PROFILE_TABS.map((tab) => (
                    <a
                      key={tab.id}
                      href={`#${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={activeTab === tab.id ? 'is-active' : ''}
                    >
                      {tab.label}
                    </a>
                  ))}
                </div>
              </nav>

              {/* Hakkımda */}
              <section id="hakkimda" className="fm-card fm-sec">
                <header className="fm-sec-head">
                  <h2><User size={18} strokeWidth={1.9} />Hakkımda</h2>
                  <Link href="/ben-kimim" className="fm-link">
                    <span>Tüm biyografi</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </header>

                <div className="fm-prose">
                  {aboutSettings.paragraph1 && <p>{aboutSettings.paragraph1}</p>}
                  {aboutSettings.paragraph2 && <p>{aboutSettings.paragraph2}</p>}
                </div>

                {quoteText && (
                  <blockquote className="fm-pull">
                    <p>“{quoteText}”</p>
                  </blockquote>
                )}

                <div className="fm-pillars">
                  <div>
                    <strong>Varoluşçu Sorgulama</strong>
                    <p>Kaygı, özgürlük, anlam arayışı ve yaşam sorumluluğu üzerine derinlikli çalışma.</p>
                  </div>
                  <div>
                    <strong>Psikanalitik Dinleme</strong>
                    <p>Bilinçdışı süreçler, tekrarlayan ilişki örüntüleri, rüyalar ve aktarım dinamikleri.</p>
                  </div>
                </div>

                <div className="fm-inline-actions">
                  <Link href="/ben-kimim" className="fm-btn fm-btn-dark">
                    <span>Hakkımda Sayfası</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link href="/varoluscu-psikanalitik-yaklasim" className="fm-btn fm-btn-soft">
                    <span>Yaklaşımı İncele</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </section>

              {/* Çalışma alanları */}
              <section id="calisma-alanlari" className="fm-card fm-sec">
                <header className="fm-sec-head">
                  <h2><Heart size={18} strokeWidth={1.9} />Çalışma Alanları</h2>
                </header>
                <p className="fm-sec-sub">
                  Size yakın gelen ekole veya konuya dokunarak doğrudan WhatsApp üzerinden ön görüşme sorabilirsiniz.
                </p>

                <div className="fm-group">
                  <span className="fm-group-label">Terapi ekolleri</span>
                  <div className="fm-chips">
                    {HERO_SCHOOLS.map((school) => (
                      <a
                        key={school.slug}
                        href={buildSchoolWhatsAppUrl(school.label)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-source={`hero_school_${school.slug}`}
                        className="fm-chip fm-chip-strong"
                      >
                        <span>{school.label}</span>
                        <ArrowUpRight size={14} strokeWidth={1.8} />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="fm-group">
                  <span className="fm-group-label">Başlıca konular</span>
                  <div className="fm-chips">
                    {HERO_TOPICS.map((topic) => (
                      <a
                        key={topic.slug}
                        href={buildTopicWhatsAppUrl(topic.label)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-source={`hero_topic_${topic.slug}`}
                        className="fm-chip"
                      >
                        <span>{topic.label}</span>
                        <ArrowUpRight size={14} strokeWidth={1.8} />
                      </a>
                    ))}
                  </div>
                </div>

                <dl className="fm-who">
                  <div><dt>Görülen danışanlar</dt><dd>Yetişkin (18+) · Bireysel</dd></div>
                  <div><dt>Görüşme türleri</dt><dd>Yüz yüze (Çankaya) · Online</dd></div>
                </dl>
              </section>

              {/* Görüşme biçimi ve adres */}
              <section id="gorusme-bicimi" className="fm-card fm-sec">
                <header className="fm-sec-head">
                  <h2><MapPin size={18} strokeWidth={1.9} />Görüşme Biçimi ve Adres</h2>
                  <span className="fm-badge">45 dk · Yetişkin bireysel</span>
                </header>

                <div className="fm-seg fm-seg-inline" role="tablist" aria-label="Görüşme türü">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sessionMode === 'face'}
                    className={sessionMode === 'face' ? 'is-on' : ''}
                    onClick={() => setSessionMode('face')}
                  >
                    <MapPin size={15} strokeWidth={1.9} />
                    <span>Yüz yüze<span className="fm-hide-sm"> (Çankaya ofisimiz)</span></span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sessionMode === 'online'}
                    className={sessionMode === 'online' ? 'is-on' : ''}
                    onClick={() => setSessionMode('online')}
                  >
                    <Video size={15} strokeWidth={1.9} />
                    <span>Online<span className="fm-hide-sm"> görüşme</span></span>
                  </button>
                </div>

                {sessionMode === 'face' ? (
                  <div className="fm-mode">
                    <div className="fm-mode-icon" aria-hidden="true"><MapPin size={22} strokeWidth={1.7} /></div>
                    <div className="fm-mode-body">
                      <h3>Çankaya&apos;da Bulunan Ofisimizde Yüz Yüze Görüşme</h3>
                      <p>
                        Ankara Çankaya&apos;da bulunan ofisimizde, tam gizlilik ve mesleki etik ilkeler çerçevesinde 45 dakikalık bireysel görüşmeler gerçekleştirilir. Görüşmeler {OFFICE_NAME} bünyesinde yapılır.
                      </p>
                      <address className="fm-address">
                        <strong>{OFFICE_NAME}</strong>
                        <span>{OFFICE_ADDRESS}</span>
                      </address>
                      <div className="fm-tags">
                        <span>Çukurambar, Çankaya</span>
                        <span>45 dakikalık seans</span>
                        <span>Tam gizlilik</span>
                      </div>
                      <div className="fm-mode-links">
                        <a href={OFFICE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="fm-link" data-track-source="home_address_map">
                          <span>Haritada aç / Yol tarifi al</span>
                          <ArrowUpRight size={14} />
                        </a>
                        <Link href="/cankaya-psikolog" className="fm-link">
                          <span>Çankaya görüşme detayları</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="fm-mode">
                    <div className="fm-mode-icon" aria-hidden="true"><Video size={22} strokeWidth={1.7} /></div>
                    <div className="fm-mode-body">
                      <h3>Türkiye ve Yurt Dışından Görüntülü Online Görüşme</h3>
                      <p>
                        Ankara dışından, Türkiye&apos;nin farklı şehirlerinden veya yurt dışından düzenli katılım sağlamak isteyen yetişkinler için güvenli görüntülü bağlantı üzerinden 45 dakikalık bireysel görüşmeler yürütülür.
                      </p>
                      <div className="fm-tags">
                        <span>Tüm Türkiye ve yurt dışı</span>
                        <span>45 dakikalık seans</span>
                        <span>Kayıt alınmaz</span>
                      </div>
                      <Link href="/online-psikolog" className="fm-link">
                        <span>Online görüşme detayları</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                )}

                <div className="fm-fee">
                  <div className="fm-fee-copy">
                    <span className="fm-fee-icon" aria-hidden="true"><Wallet size={18} strokeWidth={1.8} /></span>
                    <div>
                      <strong>Seans ücreti</strong>
                      <p>45 dakikalık seans ücreti ve uygun saatler için doğrudan ulaşabilirsiniz.</p>
                    </div>
                  </div>
                  <div className="fm-fee-actions">
                    <a href={PHONE_HREF} data-track-source="profile_fee_call" className="fm-btn fm-btn-soft">
                      <Phone size={15} strokeWidth={2} />
                      <span>Ara</span>
                    </a>
                    <a
                      href={whatsappFeeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-source="profile_fee_whatsapp"
                      className="fm-btn fm-btn-wa"
                    >
                      <WhatsAppIcon size={16} />
                      <span>WhatsApp&apos;tan Sor</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Süreç */}
              <section id="surec" className="fm-card fm-sec" aria-labelledby="process-heading">
                <header className="fm-sec-head">
                  <h2 id="process-heading"><ShieldCheck size={18} strokeWidth={1.9} />Süreç Nasıl İşler?</h2>
                  <span className="fm-badge">3 sade adım</span>
                </header>
                <ol className="fm-process">
                  {PROCESS_STEPS.map((item, i) => {
                    const IconComp = item.icon;
                    return (
                      <li key={item.title}>
                        <span className="fm-process-num" aria-hidden="true">{i + 1}</span>
                        <div>
                          <h3><IconComp size={16} strokeWidth={1.9} aria-hidden="true" />{item.title}</h3>
                          <p>{item.desc}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>

              {/* Video */}
              <section id="tanitim" className="fm-card fm-sec">
                <header className="fm-sec-head">
                  <h2><Play size={18} strokeWidth={1.9} />Video ve Tanıtım</h2>
                  <Link href="/videolarim" className="fm-link">
                    <span>Tüm videolar</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </header>

                <div className="fm-media">
                  <div className="fm-intro-video">
                    <video
                      ref={introVideoRef}
                      src="/videos/hero-intro.mp4"
                      poster="/video-covers/6fmxBmSzsDM.jpg"
                      muted={isHeroMuted}
                      loop
                      playsInline
                      preload="metadata"
                    />
                    <span className="fm-intro-label">Beni 30 saniyede tanıyın</span>
                    <button
                      type="button"
                      onClick={toggleHeroSound}
                      className="fm-sound"
                      aria-label={isHeroMuted ? 'Videonun sesini aç' : 'Videonun sesini kapat'}
                    >
                      {isHeroMuted ? <VolumeX size={15} strokeWidth={1.8} /> : <Volume2 size={15} strokeWidth={1.8} />}
                      <span>{isHeroMuted ? 'Sesi aç' : 'Sesi kapat'}</span>
                    </button>
                  </div>

                  <div className="fm-shorts">
                    {randomVideos.map((video) => {
                      const coverUrl = `/video-covers/${video.youtubeId}.jpg`;
                      const fallbackUrl = `https://i.ytimg.com/vi/${video.youtubeId}/oar2.jpg`;
                      return (
                        <Link href={`/videolarim?id=${video.id}`} key={video.id} className="fm-short" aria-label={video.title}>
                          <img
                            src={coverUrl}
                            alt={video.title}
                            loading="lazy"
                            onError={(e) => {
                              if (e.currentTarget.src !== fallbackUrl) e.currentTarget.src = fallbackUrl;
                            }}
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ YAZILAR ══════════════════ */}
      {latestArticles.length > 0 && (
        <section id="yazilar" className="fm-band">
          <div className="fm-wrap">
            <header className="fm-band-head">
              <div>
                <span className="fm-kicker">Yazılarım · {latestArticles.length} yazı</span>
                <h2 className="fm-band-title">Son Yazılarım</h2>
                <p className="fm-band-sub">
                  Psikanaliz, varoluşçuluk, insan ilişkileri ve bilinçdışının gündelik hayattaki izleri üzerine incelemeler.
                </p>
              </div>
              <div className="fm-band-ctrl">
                <button type="button" onClick={() => scrollArticles('left')} className="fm-arrow" aria-label="Önceki yazılar">
                  <ChevronLeft size={18} strokeWidth={1.8} />
                </button>
                <button type="button" onClick={() => scrollArticles('right')} className="fm-arrow" aria-label="Sonraki yazılar">
                  <ChevronRight size={18} strokeWidth={1.8} />
                </button>
                <Link href="/yazilarim" className="fm-link">
                  <span>Tüm yazılar</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </header>

            <div ref={articlesCarouselRef} className="fm-articles">
              {latestArticles.map((a) => {
                const articleDate = a.createdAt || a.date;
                let formattedDate = '';
                if (articleDate) {
                  try { formattedDate = format(new Date(articleDate), 'd MMMM yyyy', { locale: tr }); } catch { }
                }
                const cardExcerpt = a.excerpt || (a.content ? truncateText(stripHtml(a.content), 150) : '');
                const coverImage = getArticleCoverImage(a);

                return (
                  <Link href={`/yazilarim/${a.id}`} key={a.id} className="fm-article">
                    <div className="fm-article-media">
                      {coverImage ? (
                        <img src={coverImage} alt={a.title} loading="lazy" />
                      ) : (
                        <div className="fm-article-fallback">
                          <span>{a.category || 'Deneme'}</span>
                          <p>{a.title}</p>
                          <small>Furkan Manav</small>
                        </div>
                      )}
                    </div>
                    <div className="fm-article-body">
                      <div className="fm-article-meta">
                        <span>{a.category || 'Psikoloji ve Psikanaliz'}</span>
                        {formattedDate && <time>{formattedDate}</time>}
                      </div>
                      <h3>{a.title}</h3>
                      {cardExcerpt && <p>{cardExcerpt}</p>}
                      <span className="fm-article-cta">Yazıyı Oku <ArrowUpRight size={15} /></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════ LOGOS FORUM ══════════════════ */}
      <section className="fm-band fm-band-alt">
        <div className="fm-wrap fm-forum">
          <div className="fm-forum-intro">
            <span className="fm-kicker">Logos · Psikoloji Forumu</span>
            <h2 className="fm-band-title">Logos’ta Konuşulanlar</h2>
            <p className="fm-band-sub">
              Psikolojiye, ilişkilere ve iç dünyanıza dair merak ettiğiniz soruları foruma taşıyın. Onaylı psikologların yanıtları rozetle işaretlenir; dilerseniz profilinizle dilerseniz anonim olarak paylaşım yapabilirsiniz.
            </p>
            <ul className="fm-forum-points">
              <li><CheckCircle2 size={16} strokeWidth={2} />Rozetli onaylı psikologlar ve topluluk yanıtları</li>
              <li><CheckCircle2 size={16} strokeWidth={2} />İsimsiz (anonim) soru sorma ve gizlilik kontrolü</li>
              <li><CheckCircle2 size={16} strokeWidth={2} />Rüyalar, bağlanma, varoluş ve psikanaliz başlıkları</li>
            </ul>
            <div className="fm-inline-actions">
              <Link href="/forum" className="fm-btn fm-btn-dark">
                <span>Logos Forum’a Git</span>
                <ArrowRight size={15} />
              </Link>
              <Link href="/forum?compose=open" className="fm-btn fm-btn-soft">
                <span>Yeni Soru Sor</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="fm-forum-list">
            {forumPosts.map((p) => {
              const likes = Object.values(p.reactionsData || {}).filter((v: any) => v === 'like' || v === 'heart').length;
              const date = p.createdAt?.toDate ? p.createdAt.toDate() : null;
              return (
                <Link key={p.id} href={`/forum?thread=${p.id}`} className="fm-post">
                  <div className="fm-post-head">
                    <span className="fm-post-avatar">
                      {p.authorPhotoURL ? <img src={p.authorPhotoURL} alt="" /> : (p.authorName || '?')[0].toLocaleUpperCase('tr-TR')}
                    </span>
                    <div>
                      <strong>
                        {p.authorName || 'Üye'}
                        {p.authorIsPsychologist && <CheckCircle2 size={14} className="fm-post-badge" aria-label="Psikolog" />}
                      </strong>
                      <small>{p.category || 'Genel'}{date ? ` · ${format(date, 'd MMMM', { locale: tr })}` : ''}</small>
                    </div>
                  </div>
                  <p className="fm-post-body">{p.body}</p>
                  <div className="fm-post-foot">
                    <span><MessageCircle size={14} /> {p.commentCount || 0} yanıt</span>
                    <span><Heart size={14} /> {likes} beğeni</span>
                    <span className="fm-post-go">Tartışmaya katıl <ArrowUpRight size={14} /></span>
                  </div>
                </Link>
              );
            })}

            <Link href="/forum?compose=open" className="fm-post fm-post-invite">
              <MessageCircle size={20} strokeWidth={1.6} aria-hidden="true" />
              <div>
                <strong>{forumPosts.length > 0 ? 'Aklınızdaki soruyu topluluğa ve psikologlara yöneltin' : 'Logos’ta yeni bir tartışma başlatın'}</strong>
                <p>Kaygı, ilişkiler, rüyalar ya da bir kavram hakkında merak ettiğinizi paylaşın; birlikte düşünelim.</p>
              </div>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════ GÜNÜN SÖZÜ ══════════════════ */}
      <section className="fm-quote-band">
        <div className="fm-wrap">
          <span className="fm-kicker fm-kicker-light">Günün Sözü · Psikanaliz ve Varoluş</span>
          <blockquote className="fm-quote">“{dailyQuote.text}”</blockquote>
          <div className="fm-quote-foot">
            <span>— {dailyQuote.author}</span>
            <Link href="/iletisim" className="fm-link fm-link-light">
              <span>Randevu ve görüşme talebi</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
