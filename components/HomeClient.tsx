'use client';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Heart, MessageCircle, ChevronLeft, ChevronRight, CheckCircle2, Phone, MapPin, Volume2, VolumeX, Lock, Clock, Calendar, ShieldCheck, Video, FileText, Sparkles } from 'lucide-react';
import { collection, query, orderBy, limit, getDocs, getDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { LOCAL_ARTICLES } from '@/data/local-articles';
import { getArticleCoverImage } from '@/lib/articleCovers';
import { QUOTES } from '@/data/quotes';
import { DEFAULT_HERO_SETTINGS, DEFAULT_HERO_WHATSAPP_URL, HeroSettings } from '@/lib/heroSettings';
import { DEFAULT_ABOUT_SETTINGS, AboutSettings } from '@/lib/aboutSettings';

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

const stripHtml = (html: string) => {
  return html
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
};

const truncateText = (text: string, limit: number) => {
  if (text.length <= limit) return text;
  const sub = text.slice(0, limit);
  const lastSpace = sub.lastIndexOf(' ');
  if (lastSpace === -1) return sub + '...';
  return sub.slice(0, lastSpace) + '...';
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
    step: '1. Adım',
    title: '15 Dk Ücretsiz Ön Görüşme',
    desc: 'Telefonda veya görüntülü olarak kısaca tanışır, ihtiyacınızı dinler ve aklınızdaki soruları yanıtlarım. Hiçbir başlama zorunluluğu yoktur.',
    icon: Clock,
  },
  {
    step: '2. Adım',
    title: "Size Uygun Plan (Online veya Çankaya'daki Ofisimizde Yüz Yüze)",
    desc: "Görüşme sıklığını, seans süresini (45 dakika) ve size en rahat gelen formatı — online ya da Çankaya'da bulunan ofisimizde yüz yüze — birlikte belirleriz.",
    icon: Calendar,
  },
  {
    step: '3. Adım',
    title: 'Düzenli ve Gizli Görüşme Süreci',
    desc: 'Tam gizlilik ve etik ilkeler çerçevesinde kendi hızınızda ilerlersiniz.',
    icon: ShieldCheck,
  },
];

const WhatsAppIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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

  // Kapak içeriği (yönetim panelinden düzenlenir)
  const [heroSettings, setHeroSettings] = useState<HeroSettings>(DEFAULT_HERO_SETTINGS);
  const [isHeroMuted, setIsHeroMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const [sessionMode, setSessionMode] = useState<'face' | 'online'>('face');
  const [activeProfileTab, setActiveProfileTab] = useState<string>('gorusme-bicimi');

  useEffect(() => {
    async function loadHeroSettings() {
      try {
        const snap = await getDoc(doc(db, 'settings', 'hero'));
        if (snap.exists()) {
          const data = snap.data();
          if (Number(data?.version) >= 2) {
            setHeroSettings(prev => ({
              ...prev,
              ...data,
              slide1: { ...prev.slide1, ...(data.slide1 || {}) },
              slide2: { ...prev.slide2, ...(data.slide2 || {}) },
            }));
          }
        }
      } catch (err) {
        console.warn('Hero settings fetch notice:', err);
      }
    }
    loadHeroSettings();
  }, []);

  // About Section settings state
  const [aboutSettings, setAboutSettings] = useState<AboutSettings>(DEFAULT_ABOUT_SETTINGS);

  useEffect(() => {
    async function loadAboutSettings() {
      try {
        const snap = await getDoc(doc(db, 'settings', 'about'));
        if (snap.exists()) {
          setAboutSettings(prev => ({
            ...prev,
            ...snap.data(),
          }));
        }
      } catch (err) {
        console.warn('About settings fetch notice:', err);
      }
    }
    loadAboutSettings();
  }, []);

  useEffect(() => {
    [heroVideoRef.current, mobileVideoRef.current].forEach((vid) => {
      if (!vid) return;
      const isVisible = vid.offsetParent !== null;
      vid.muted = !isVisible || isHeroMuted;
      if (isVisible) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [isHeroMuted]);

  const toggleHeroSound = () => {
    const nextMuted = !isHeroMuted;
    setIsHeroMuted(nextMuted);
    [heroVideoRef.current, mobileVideoRef.current].forEach((vid) => {
      if (!vid) return;
      const isVisible = vid.offsetParent !== null;
      vid.muted = !isVisible || nextMuted;
      if (isVisible && vid.paused) {
        vid.play().catch(() => {});
      }
    });
  };

  const whatsappIntroUrl = DEFAULT_HERO_WHATSAPP_URL;
  const whatsappFeeUrl =
    'https://wa.me/905078751503?text=Merhaba%20Furkan%20Bey%2C%20seans%20%C3%BCcreti%20ve%20m%C3%BCsait%20randevu%20saatleri%20hakk%C4%B1nda%20bilgi%20alabilir%20miyim%3F';
  const buildSchoolWhatsAppUrl = (school: string) =>
    `https://wa.me/905078751503?text=${encodeURIComponent(
      `Merhaba Furkan Bey, "${school}" yaklaşımı ile 15 dakikalık ücretsiz ön görüşme ve uygun saatler hakkında bilgi almak istiyorum.`
    )}`;
  const buildTopicWhatsAppUrl = (topic: string) =>
    `https://wa.me/905078751503?text=${encodeURIComponent(
      `Merhaba Furkan Bey, "${topic}" konusu üzerine 15 dakikalık ücretsiz ön görüşme ve uygun saatler hakkında bilgi almak istiyorum.`
    )}`;

  const scrollArticles = (direction: 'left' | 'right') => {
    if (articlesCarouselRef.current) {
      const firstCard = articlesCarouselRef.current.firstElementChild as HTMLElement | null;
      const scrollAmount = firstCard ? firstCard.offsetWidth + 28 : articlesCarouselRef.current.clientWidth * 0.35;
      articlesCarouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    // Varsayılan olarak en son yüklenen 4 videoyu göster, ardından kanaldan canlı listeyi senkronize et
    setRandomVideos(YOUTUBE_SHORTS.slice(0, 4));
    fetch('/api/youtube-shorts')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data?.shorts) && data.shorts.length >= 4) {
          setRandomVideos(data.shorts.slice(0, 4));
        }
      })
      .catch(() => { });
  }, []);

  useEffect(() => {
    const getDailyQuote = () => {
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const diff = now.getTime() - start.getTime();
      const oneDay = 1000 * 60 * 60 * 24;
      const day = Math.floor(diff / oneDay);
      return QUOTES[day % QUOTES.length];
    };

    setDailyQuote(getDailyQuote());

    const interval = setInterval(() => {
      setDailyQuote(getDailyQuote());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    getDocs(query(collection(db, 'forum'), orderBy('createdAt', 'desc'), limit(15)))
      .then(async snap => {
        const posts = snap.docs
          .map(d => ({ id: d.id, ...d.data() } as any))
          .filter(p => !p.isRepost && p.body)
          .slice(0, 3);
        // Psikolog rozeti ve güncel fotoğraf yazarın profilinden gelir
        const authors = await Promise.all(
          [...new Set(posts.map(p => p.uid).filter(Boolean))].map(uid => getDoc(doc(db, 'users', uid)).catch(() => null))
        );
        const byUid: Record<string, any> = {};
        authors.forEach(a => { if (a?.exists()) byUid[a.id] = a.data(); });
        setForumPosts(posts
          .filter(p => { const u = byUid[p.uid]; return !(u?.isBanned || u?.isFrozen || u?.isDeleted || u?.isPrivate); })
          .map(p => {
            const u = byUid[p.uid] || {};
            const psych = !u.hideBadge && Boolean(p.authorIsPsychologist || (u.isPsychologist && (u.psychologistStatus === 'approved' || !u.psychologistStatus)) || u.role === 'psychologist');
            return { ...p, authorPhotoURL: u.photoURL || p.authorPhotoURL, authorIsPsychologist: psych };
          }));
      })
      .catch(() => { });
  }, []);

  useEffect(() => {
    async function fetchLatest() {
      try {
        const snap = await getDocs(query(collection(db, 'articles'), orderBy('createdAt', 'desc'), limit(15)));
        const fbArticles = snap.docs.map(d => {
          const data = d.data();
          return { id: d.id, ...data, createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : (data.createdAt || null) };
        });

        const combined = [...fbArticles, ...LOCAL_ARTICLES]
          .sort((a: any, b: any) => new Date(b.createdAt || b.date || 0).getTime() - new Date(a.createdAt || a.date || 0).getTime())
          .slice(0, 8);

        setLatestArticles(combined);
      } catch (e) {
        console.error("Error fetching latest articles:", e);
      }
    }
    fetchLatest();
  }, []);







  return (
    <>
      {/* ══════════════════ YENİ PROFİL ODAKLI AÇILIŞ MERKEZİ (ÖZGÜN EDİTORYAL TASARIM) ══════════════════ */}
      <section className="pf-shell" aria-label="Psikolog Furkan Manav Profil ve İletişim">
        <div className="pf-container">
          <div className="pf-grid">
            {/* ── SOL ANA SÜTUN: KİMLİK, SEKMELER, GÖRÜŞME BİÇİMİ, EKOLLER, ÜCRET BİLGİSİ, HAKKIMDA, SÜREÇ ── */}
            <div className="pf-main-col">
              {/* 1. ANA KİMLİK VE DOĞRUDAN İLETİŞİM KARTI */}
              <div className="pf-card pf-hero-card">
                <div className="pf-hero-top">
                  <div className="pf-avatar-box">
                    <Image
                      src={heroSettings.slide1.bgImage || '/pskfurkanmanav.jpeg'}
                      alt="Psikolog Furkan Manav"
                      fill
                      priority
                      sizes="112px"
                      style={{ objectFit: 'cover', objectPosition: 'center 16%' }}
                    />
                  </div>

                  <div className="pf-identity">
                    <span className="pf-eyebrow">Yetişkin Bireysel Psikolojik Destek</span>
                    <h1 className="pf-name">Psikolog Furkan Manav</h1>
                    <p className="pf-approach">Varoluşçu ve Psikanalitik Yaklaşım</p>

                    <div className="pf-meta-row" aria-label="Temel Bilgiler">
                      <span className="pf-meta-pill">
                        <MapPin size={14} strokeWidth={1.9} />
                        <span>Çankaya&apos;da bulunan ofisimizde yüz yüze ve online</span>
                      </span>
                      <span className="pf-meta-pill">
                        <Lock size={14} strokeWidth={1.9} />
                        <span>%100 Gizlilik</span>
                      </span>
                      <span className="pf-meta-pill">
                        <Clock size={14} strokeWidth={1.9} />
                        <span>45 Dakika Seans</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sakin ve yargısız bilgilendirme şeridi */}
                <div className="pf-intro-strip">
                  <p>
                    Nereden başlayacağınızı bilmiyorsanız tek başınıza çözmek zorunda değilsiniz. Karar vermeden önce <strong>15 dakikalık ücretsiz ön görüşmede</strong> tanışabilir, sürecin size uygun olup olmadığına birlikte bakabiliriz.
                  </p>
                </div>

                {/* Doğrudan Dönüşüm Butonları (Randevu Takvimi Yerine Net ve Baskısız Aksiyonlar) */}
                <div className="pf-actions-row">
                  <a
                    href={whatsappIntroUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-source="hero_primary_whatsapp"
                    className="pf-btn pf-btn-wa"
                  >
                    <WhatsAppIcon />
                    <span>WhatsApp&apos;tan Yaz — 15 Dk Ücretsiz Ön Görüşme</span>
                  </a>

                  <a
                    href="tel:+905078751503"
                    data-track-source="hero_primary_call"
                    className="pf-btn pf-btn-call"
                  >
                    <Phone size={17} strokeWidth={2} />
                    <span>0507 875 15 03</span>
                  </a>

                  <Link href="/iletisim" className="pf-btn pf-btn-ghost">
                    <MessageCircle size={16} strokeWidth={1.9} />
                    <span>Soru Sor</span>
                  </Link>
                </div>
              </div>

              {/* 2. HIZLI BÖLÜM SEKMELERİ */}
              <nav className="pf-tabs-card" aria-label="Sayfa Bölümleri">
                {[
                  { id: 'gorusme-bicimi', label: 'Görüşme Biçimi' },
                  { id: 'calisma-alanlari', label: 'Ekoller ve Konular' },
                  { id: 'hakkimda', label: 'Hakkımda' },
                  { id: 'surec', label: 'Süreç Nasıl İşler?' },
                  { id: 'yazilar', label: 'Yazılar ve Videolar' },
                  { id: 'home-faq-title', label: 'SSS' },
                ].map((tab) => (
                  <a
                    key={tab.id}
                    href={`#${tab.id}`}
                    onClick={() => setActiveProfileTab(tab.id)}
                    className={`pf-tab-link ${activeProfileTab === tab.id ? 'is-active' : ''}`}
                  >
                    {tab.label}
                  </a>
                ))}
              </nav>

              {/* 3. MOBİL TANITIM VİDEOSU (YALNIZCA MOBİLDE SEKMELERİN ALTINDA KOMPAKT GÖSTERİLİR) */}
              <div className="pf-card pf-video-mobile-only">
                <div className="pf-video-card-head">
                  <span className="pf-video-kicker">30 Saniyede Tanıyın</span>
                  <h2 className="pf-card-title-sm">Başlamadan Önce Kısa Tanıtım</h2>
                </div>
                <div className="pf-video-frame-wrap">
                  <video
                    ref={mobileVideoRef}
                    src="/videos/hero-intro.mp4"
                    poster="/video-covers/6fmxBmSzsDM.jpg"
                    autoPlay
                    muted={isHeroMuted}
                    loop
                    playsInline
                    preload="metadata"
                    className="pf-video-el"
                  />
                  <button
                    type="button"
                    onClick={toggleHeroSound}
                    className="hx-sound-btn"
                    aria-label={isHeroMuted ? 'Videonun sesini aç' : 'Videonun sesini kapat'}
                  >
                    {isHeroMuted ? <VolumeX size={15} strokeWidth={1.8} /> : <Volume2 size={15} strokeWidth={1.8} />}
                    <span>{isHeroMuted ? 'Sesi Aç' : 'Sesi Kapat'}</span>
                  </button>
                </div>
              </div>

              {/* 4. GÖRÜŞME BİÇİMİ KARTI (YÜZ YÜZE ÇANKAYA OFİSİMİZ / ONLİNE SEKMELİ) */}
              <section id="gorusme-bicimi" className="pf-card pf-section-card">
                <div className="pf-card-head">
                  <div className="pf-card-head-title">
                    <MapPin size={18} strokeWidth={1.9} />
                    <h2>Görüşme Biçimi ve Konum</h2>
                  </div>
                  <span className="pf-card-badge">45 Dakika · Yetişkin Bireysel</span>
                </div>

                <div className="pf-mode-tabs" role="tablist" aria-label="Görüşme Türü">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sessionMode === 'face'}
                    onClick={() => setSessionMode('face')}
                    className={`pf-mode-tab ${sessionMode === 'face' ? 'is-active' : ''}`}
                  >
                    <MapPin size={15} strokeWidth={1.9} />
                    <span>Yüz Yüze (Çankaya Ofisimiz)</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sessionMode === 'online'}
                    onClick={() => setSessionMode('online')}
                    className={`pf-mode-tab ${sessionMode === 'online' ? 'is-active' : ''}`}
                  >
                    <Video size={15} strokeWidth={1.9} />
                    <span>Online Görüşme</span>
                  </button>
                </div>

                {sessionMode === 'face' ? (
                  <div className="pf-mode-panel">
                    <div className="pf-mode-panel-main">
                      <h3>Çankaya&apos;da Bulunan Ofisimizde Yüz Yüze Görüşme</h3>
                      <p>
                        Ankara Çankaya&apos;da bulunan ofisimizde, tam gizlilik ve mesleki etik ilkeler çerçevesinde 45 dakikalık bireysel görüşmeler gerçekleştirilir. Randevu planlaması sırasında konum bilgileri doğrudan paylaşılır.
                      </p>
                      <div className="pf-mode-tags">
                        <span>Çankaya, Ankara</span>
                        <span>45 Dakikalık Seans</span>
                        <span>Tam Gizlilik</span>
                      </div>
                    </div>
                    <div className="pf-mode-panel-actions">
                      <Link href="/cankaya-psikolog" className="pf-text-link">
                        <span>Çankaya Görüşme Detayları</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="pf-mode-panel">
                    <div className="pf-mode-panel-main">
                      <h3>Türkiye ve Yurt Dışından Görüntülü Online Görüşme</h3>
                      <p>
                        Ankara dışından, Türkiye&apos;nin farklı şehirlerinden veya yurt dışından düzenli katılım sağlamak isteyen yetişkinler için güvenli görüntülü bağlantı üzerinden 45 dakikalık bireysel görüşmeler yürütülür.
                      </p>
                      <div className="pf-mode-tags">
                        <span>Tüm Türkiye ve Yurt Dışı</span>
                        <span>45 Dakikalık Seans</span>
                        <span>Kayıt Alınmaz</span>
                      </div>
                    </div>
                    <div className="pf-mode-panel-actions">
                      <Link href="/online-psikolog" className="pf-text-link">
                        <span>Online Görüşme Detayları</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                )}
              </section>

              {/* 5. TERAPİ EKOLLERİ VE ÇALIŞMA KONULARI KARTI */}
              <section id="calisma-alanlari" className="pf-card pf-section-card">
                <div className="pf-card-head">
                  <div className="pf-card-head-title">
                    <Sparkles size={18} strokeWidth={1.9} />
                    <h2>Hangi Konularda ve Ekollerde Görüşebilirsiniz?</h2>
                  </div>
                </div>
                <p className="pf-card-sub">
                  Size yakın gelen terapi ekolüne veya çalışma konusuna dokunarak doğrudan WhatsApp üzerinden ön görüşme sorabilirsiniz.
                </p>

                <div className="hm-topics-group">
                  <span className="hm-topics-group-label">Terapi Ekolleri</span>
                  <div className="hm-topic-chips" role="list" aria-label="Terapi Ekolleri">
                    {HERO_SCHOOLS.map((school) => (
                      <a
                        key={school.slug}
                        href={buildSchoolWhatsAppUrl(school.label)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-source={`hero_school_${school.slug}`}
                        className="hm-topic-chip hm-topic-chip--school"
                      >
                        <span>{school.label}</span>
                        <ArrowUpRight size={14} strokeWidth={1.7} />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="hm-topics-group">
                  <span className="hm-topics-group-label">Çalışma Konuları</span>
                  <div className="hm-topic-chips" role="list" aria-label="Çalışma Konuları">
                    {HERO_TOPICS.map((topic) => (
                      <a
                        key={topic.slug}
                        href={buildTopicWhatsAppUrl(topic.label)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-source={`hero_topic_${topic.slug}`}
                        className="hm-topic-chip"
                      >
                        <span>{topic.label}</span>
                        <ArrowUpRight size={14} strokeWidth={1.7} />
                      </a>
                    ))}
                  </div>
                </div>
              </section>

              {/* 6. SEANS ÜCRETİ VE ÖN GÖRÜŞME BİLGİ ŞERİDİ */}
              <div className="pf-card pf-fee-card">
                <div className="pf-fee-copy">
                  <div className="pf-fee-icon-wrap" aria-hidden="true">
                    <FileText size={18} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h2>Seans ve Ön Görüşme Bilgisi</h2>
                    <p>45 dakikalık seans ücreti ve uygun saatler için doğrudan ulaşabilirsiniz.</p>
                  </div>
                </div>
                <div className="pf-fee-actions">
                  <a
                    href="tel:+905078751503"
                    data-track-source="profile_fee_call"
                    className="pf-fee-btn-phone"
                  >
                    <Phone size={15} strokeWidth={2} />
                    <span>+90 507 875 15 03</span>
                  </a>
                  <a
                    href={whatsappFeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-source="hero_fee_inquiry_whatsapp"
                    className="pf-fee-btn-wa"
                  >
                    <WhatsAppIcon />
                    <span>WhatsApp&apos;tan Sor</span>
                  </a>
                </div>
              </div>

              {/* 7. HAKKIMDA VE YAKLAŞIM KARTI */}
              <section id="hakkimda" className="pf-card pf-section-card">
                <div className="pf-card-head">
                  <div className="pf-card-head-title">
                    <Heart size={18} strokeWidth={1.9} />
                    <h2>Hakkımda ve Yaklaşım</h2>
                  </div>
                  <Link href="/ben-kimim" className="pf-text-link">
                    <span>Tüm Biyografi</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>

                <div className="pf-bio-text">
                  {aboutSettings.paragraph1 && <p>{aboutSettings.paragraph1}</p>}
                  {aboutSettings.paragraph2 && <p>{aboutSettings.paragraph2}</p>}
                </div>

                {aboutSettings.quote && (
                  <blockquote className="pf-bio-quote">
                    <p>“{aboutSettings.quote.replace(/^["“”']+|["“”']+$/g, '')}”</p>
                  </blockquote>
                )}

                <div className="pf-pillars-grid">
                  <div className="pf-pillar-card">
                    <strong>Varoluşçu Sorgulama</strong>
                    <p>Kaygı, özgürlük, anlam arayışı ve yaşam sorumluluğu üzerine derinlikli çalışma.</p>
                  </div>
                  <div className="pf-pillar-card">
                    <strong>Psikanalitik Dinleme</strong>
                    <p>Bilinçdışı süreçler, tekrarlayan ilişki örüntüleri, rüyalar ve aktarım dinamikleri.</p>
                  </div>
                </div>

                <div className="pf-bio-links">
                  <Link href="/ben-kimim" className="pf-btn pf-btn-dark-sm">
                    <span>Hakkımda Sayfası</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link href="/varoluscu-psikanalitik-yaklasim" className="pf-btn pf-btn-ghost">
                    <span>Yaklaşımı İncele</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </section>

              {/* 8. SÜREÇ NASIL İŞLİYOR? — 3 ADIMDA ŞEFFAF AKIŞ */}
              <section id="surec" className="pf-card pf-section-card" aria-labelledby="process-heading">
                <div className="pf-card-head">
                  <div className="pf-card-head-title">
                    <ShieldCheck size={18} strokeWidth={1.9} />
                    <h2 id="process-heading">Süreç Nasıl İşliyor?</h2>
                  </div>
                  <span className="pf-card-badge">3 Sade Adım</span>
                </div>
                <p className="pf-card-sub">
                  İlk adımı atarken belirsizlik yaşamamanız için görüşme sürecini üç sade adımda planlıyoruz.
                </p>

                <div className="pf-steps-list">
                  {PROCESS_STEPS.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <article key={item.step} className="pf-step-row">
                        <div className="pf-step-icon-box" aria-hidden="true">
                          <IconComp size={18} strokeWidth={1.8} />
                        </div>
                        <div className="pf-step-content">
                          <span className="pf-step-tag">{item.step}</span>
                          <h3>{item.title}</h3>
                          <p>{item.desc}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* ── SAĞ SABİT SÜTUN (MASAÜSTÜ): RANDEVU TAKVİMİ YOK — TANITIM VİDEOSU + HIZLI ÖN GÖRÜŞME KARTI ── */}
            <aside className="pf-side-col" aria-label="Tanıtım Videosu ve Hızlı İletişim">
              <div className="pf-side-sticky">
                <div className="pf-side-card">
                  <div className="pf-side-header">
                    <span className="pf-side-eyebrow">Başlamadan Önce</span>
                    <h2>Beni 30 Saniyede Tanıyın</h2>
                  </div>

                  <div className="pf-side-video-wrap">
                    <video
                      ref={heroVideoRef}
                      src="/videos/hero-intro.mp4"
                      poster="/video-covers/6fmxBmSzsDM.jpg"
                      autoPlay
                      muted={isHeroMuted}
                      loop
                      playsInline
                      preload="auto"
                      className="pf-video-el"
                    />
                    <button
                      type="button"
                      onClick={toggleHeroSound}
                      className="hx-sound-btn"
                      aria-label={isHeroMuted ? 'Videonun sesini aç' : 'Videonun sesini kapat'}
                    >
                      {isHeroMuted ? <VolumeX size={15} strokeWidth={1.8} /> : <Volume2 size={15} strokeWidth={1.8} />}
                      <span>{isHeroMuted ? 'Sesi Aç' : 'Sesi Kapat'}</span>
                    </button>
                  </div>

                  <div className="pf-side-body">
                    <ul className="pf-side-checks">
                      <li>
                        <CheckCircle2 size={15} strokeWidth={2} />
                        <span>15 dakikalık ücretsiz ön görüşme</span>
                      </li>
                      <li>
                        <CheckCircle2 size={15} strokeWidth={2} />
                        <span>45 dakikalık bireysel görüşme çerçevesi</span>
                      </li>
                      <li>
                        <CheckCircle2 size={15} strokeWidth={2} />
                        <span>Çankaya ofisimizde yüz yüze ve online</span>
                      </li>
                    </ul>

                    <div className="pf-side-ctas">
                      <a
                        href={whatsappIntroUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-source="sidebar_whatsapp"
                        className="pf-btn pf-btn-wa pf-btn-full"
                      >
                        <WhatsAppIcon />
                        <span>WhatsApp&apos;tan Ön Görüşme Sor</span>
                      </a>
                      <a
                        href="tel:+905078751503"
                        data-track-source="sidebar_call"
                        className="pf-btn pf-btn-call pf-btn-full"
                      >
                        <Phone size={16} strokeWidth={2} />
                        <span>Hemen Ara · 0507 875 15 03</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ══════════════════ II — SON YAZILARIM (EDİTORYAL SEÇKİ) ══════════════════ */}
      {latestArticles.length > 0 && (
        <section id="yazilar" className="hm-section hm-articles">
          <div className="hm-wrap">
            <div className="hm-sec-bar">
              <span className="hm-sec-label">Güncel İçerikler</span>
              <span className="hm-sec-rule" aria-hidden="true" />
              <span className="hm-sec-meta">{latestArticles.length} yazı</span>
            </div>

            <div className="hm-header-row">
              <div>
                <h2 className="hm-sec-title">Son Yazılarım</h2>
                <p className="hm-sec-sub">
                  Psikanaliz, varoluşçuluk, insan ilişkileri ve bilinçdışının gündelik hayattaki izleri üzerine incelemeler.
                </p>
              </div>

              <div className="hm-articles-controls">
                <div className="hm-arrow-group">
                  <button
                    type="button"
                    onClick={() => scrollArticles('left')}
                    className="hm-arrow-btn"
                    title="Önceki"
                    aria-label="Önceki yazılar"
                  >
                    <ChevronLeft size={18} strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollArticles('right')}
                    className="hm-arrow-btn"
                    title="Sonraki"
                    aria-label="Sonraki yazılar"
                  >
                    <ChevronRight size={18} strokeWidth={1.6} />
                  </button>
                </div>
                <Link href="/yazilarim" className="hm-all-link">
                  <span>Tüm Arşivi İncele</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            <div
              ref={articlesCarouselRef}
              className="hm-articles-track"
            >
              {latestArticles.map((a, idx) => {
                const articleDate = a.createdAt || a.date;
                let formattedDate = '';
                if (articleDate) {
                  try {
                    formattedDate = format(new Date(articleDate), 'd MMMM yyyy', { locale: tr });
                  } catch { }
                }

                const cardExcerpt = a.excerpt || (a.content ? truncateText(stripHtml(a.content), 175) : '');
                const coverImage = getArticleCoverImage(a);

                return (
                  <Link href={`/yazilarim/${a.id}`} key={a.id} className="hm-article-card">
                    {/* Görsel veya Editoryal Monografi Kapağı */}
                    <div className="hm-article-media">
                      {coverImage ? (
                        <>
                          <img
                            src={coverImage}
                            alt={a.title}
                            className="hm-article-img"
                          />
                          <div className="hm-article-img-shade" aria-hidden="true" />
                        </>
                      ) : (
                        <div className="hm-monograph-cover">
                          <div className="hm-monograph-frame">
                            <div className="hm-monograph-top">
                              <span>PSİKANALİTİK DEFTER</span>
                            </div>
                            <div className="hm-monograph-center">
                              <span className="hm-monograph-ornament" aria-hidden="true">§</span>
                              <p className="hm-monograph-title">{a.title}</p>
                            </div>
                            <div className="hm-monograph-bottom">
                              <span>Furkan Manav</span>
                              <span>{a.category || 'Deneme'}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Kart İçeriği */}
                    <div className="hm-article-body">
                      <div className="hm-article-meta">
                        <span className="hm-article-cat">{a.category || 'Psikoloji ve Psikanaliz'}</span>
                        {formattedDate && <time className="hm-article-date">{formattedDate}</time>}
                      </div>

                      <h3 className="hm-article-heading">{a.title}</h3>

                      {cardExcerpt && (
                        <p className="hm-article-excerpt">{cardExcerpt}</p>
                      )}

                      <div className="hm-article-foot">
                        <span>Yazıyı Oku</span>
                        <ArrowUpRight size={16} strokeWidth={1.6} className="hm-article-arrow" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════ III — ÖNE ÇIKAN VİDEOLARIM ══════════════════ */}
      {randomVideos.length > 0 && (
        <section className="hm-section hm-videos">
          <div className="hm-wrap">
            <div className="hm-sec-bar">
              <span className="hm-sec-label">Video Paylaşımları</span>
              <span className="hm-sec-rule" aria-hidden="true" />
              <span className="hm-sec-meta">Kısa Kayıtlar</span>
            </div>

            <div className="hm-header-row">
              <div>
                <h2 className="hm-sec-title" style={{ marginBottom: 0 }}>Öne Çıkan Videolarım</h2>
              </div>
              <Link href="/videolarim" className="hm-all-link">
                <span>Tüm Videoları Gör</span>
                <ArrowUpRight size={15} strokeWidth={1.6} />
              </Link>
            </div>

            <div className="hm-videos-grid">
              {randomVideos.map((video) => {
                const coverUrl = `/video-covers/${video.youtubeId}.jpg`;
                const fallbackUrl = `https://i.ytimg.com/vi/${video.youtubeId}/oar2.jpg`;
                return (
                  <Link
                    href={`/videolarim?id=${video.id}`}
                    key={video.id}
                    className="hm-video-card"
                    aria-label={video.title}
                  >
                    <div className="hm-video-frame is-custom-cover">
                      <img
                        src={coverUrl}
                        alt={video.title}
                        loading="lazy"
                        onError={(e) => {
                          if (e.currentTarget.src !== fallbackUrl) {
                            e.currentTarget.src = fallbackUrl;
                          }
                        }}
                        className="hm-video-cover-img"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════ IV — LOGOS PSİKOLOJİ FORUMU ══════════════════ */}
      <section className="hm-section hm-forum">
        <div className="hm-wrap">
          <div className="hm-sec-bar">
            <span className="hm-sec-label">Logos · Psikoloji Forumu</span>
            <span className="hm-sec-rule" aria-hidden="true" />
            <span className="hm-sec-meta">Topluluk ve Tartışma</span>
          </div>

          <div className="hm-forum-layout">
            {/* Sol: Editoryal Forum Tanıtımı */}
            <div className="hm-forum-intro">
              <h2 className="hm-sec-title">Logos’ta Konuşulanlar</h2>
              <p className="hm-forum-lead">
                Psikolojiye, ilişkilere ve iç dünyanıza dair merak ettiğiniz soruları foruma taşıyın. Onaylı psikologların yanıtları altın rozetle işaretlenir; dilerseniz profilinizle dilerseniz anonim olarak paylaşım yapabilirsiniz.
              </p>

              <ul className="hm-forum-features">
                <li>
                  <span>I.</span>
                  <span>Altın rozetli onaylı psikologlar ve topluluk yanıtları</span>
                </li>
                <li>
                  <span>II.</span>
                  <span>İsimsiz (anonim) soru sorma ve gizlilik kontrolü</span>
                </li>
                <li>
                  <span>III.</span>
                  <span>Rüyalar, bağlanma, varoluş ve psikanaliz başlıkları</span>
                </li>
              </ul>

              <div className="hm-forum-actions">
                <Link href="/forum" className="hm-btn-dark">
                  <span>Logos Forum’a Git</span>
                  <ArrowRight size={15} strokeWidth={1.6} />
                </Link>
                <Link href="/forum?compose=open" className="hm-btn-outline">
                  <span>Yeni Soru Sor</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            {/* Sağ: Son Tartışmalar & Soru Kartı */}
            <div className="hm-forum-cards">
              {forumPosts.length > 0 ? (
                <>
                  {forumPosts.map((p, idx) => {
                    const likes = Object.values(p.reactionsData || {}).filter((v: any) => v === 'like' || v === 'heart').length;
                    const date = p.createdAt?.toDate ? p.createdAt.toDate() : null;
                    return (
                      <Link key={p.id} href={`/forum?thread=${p.id}`} className="hm-forum-card">
                        <div className="hm-forum-card-top">
                          <div className="hm-forum-author">
                            <span className="hm-forum-avatar">
                              {p.authorPhotoURL ? (
                                <img src={p.authorPhotoURL} alt="" />
                              ) : (
                                (p.authorName || '?')[0].toLocaleUpperCase('tr-TR')
                              )}
                            </span>
                            <div>
                              <strong className="hm-forum-name">
                                {p.authorName || 'Üye'}
                                {p.authorIsPsychologist && (
                                  <CheckCircle2 size={14} color="#2b547e" aria-label="Psikolog" />
                                )}
                              </strong>
                              <small className="hm-forum-sub">
                                {p.category || 'Genel'}
                                {date ? ` · ${format(date, 'd MMMM', { locale: tr })}` : ''}
                              </small>
                            </div>
                          </div>
                        </div>

                        <p className="hm-forum-body">{p.body}</p>

                        <div className="hm-forum-foot">
                          <div className="hm-forum-stats">
                            <span><MessageCircle size={14} /> {p.commentCount || 0} yanıt</span>
                            <span><Heart size={14} /> {likes} beğeni</span>
                          </div>
                          <span className="hm-forum-read">
                            Tartışmaya Katıl <ArrowUpRight size={14} />
                          </span>
                        </div>
                      </Link>
                    );
                  })}

                  <Link href="/forum?compose=open" className="hm-forum-card hm-forum-invite">
                    <div className="hm-forum-invite-top">
                      <span>YENİ TARTIŞMA BAŞLAT</span>
                      <MessageCircle size={18} strokeWidth={1.5} />
                    </div>
                    <h3>Aklınızdaki soruyu topluluğa ve psikologlara yöneltin</h3>
                    <p>
                      Kaygı, ilişkiler, rüyalar ya da bir kavram hakkında merak ettiğinizi paylaşın; birlikte düşünelim.
                    </p>
                    <span className="hm-forum-invite-cta">
                      <span>Şimdi Gönderi Oluştur</span>
                      <ArrowRight size={15} strokeWidth={1.6} />
                    </span>
                  </Link>
                </>
              ) : (
                <Link href="/forum?compose=open" className="hm-forum-card hm-forum-invite">
                  <div className="hm-forum-invite-top">
                    <span>LOGOS PSİKOLOJİ FORUMU</span>
                    <MessageCircle size={18} strokeWidth={1.5} />
                  </div>
                  <h3>Logos’ta yeni bir tartışma başlatın</h3>
                  <p>
                    Kaygı, ilişkiler, rüyalar ya da bir kavram hakkında merak ettiğinizi yazın; psikologlar ve topluluk yanıtlasın.
                  </p>
                  <span className="hm-forum-invite-cta">
                    <span>Foruma Katıl ve Soru Sor</span>
                    <ArrowRight size={15} strokeWidth={1.6} />
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ V — GÜNÜN EPİGRAFI ══════════════════ */}
      <section className="hm-epigraph">
        <div className="hm-wrap">
          <div className="hm-epigraph-inner">
            <div className="hm-epigraph-meta">
              <span>Günün Sözü</span>
              <span>Psikanaliz ve Varoluş</span>
            </div>
            <blockquote className="hm-epigraph-quote">
              “{dailyQuote.text}”
            </blockquote>
            <div className="hm-epigraph-foot">
              <span className="hm-epigraph-author">— {dailyQuote.author}</span>
              <Link href="/iletisim" className="hm-epigraph-cta">
                <span>Randevu ve Görüşme Talebi</span>
                <ArrowUpRight size={15} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
