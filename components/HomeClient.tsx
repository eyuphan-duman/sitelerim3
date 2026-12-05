'use client';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Heart, MessageCircle, ChevronLeft, ChevronRight, CheckCircle2, Phone, MapPin, Volume2, VolumeX, Lock, Clock, Calendar, ShieldCheck } from 'lucide-react';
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
    const vid = heroVideoRef.current;
    if (!vid) return;
    vid.muted = isHeroMuted;
    vid.play().catch(() => {});
  }, [isHeroMuted]);

  const toggleHeroSound = () => {
    const nextMuted = !isHeroMuted;
    setIsHeroMuted(nextMuted);
    const vid = heroVideoRef.current;
    if (vid) {
      vid.muted = nextMuted;
      if (vid.paused) {
        vid.play().catch(() => {});
      }
    }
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
      {/* ══════════════════ KAPAK (GÜVEN ODAKLI KARŞILAMA VE TANITIM VİDEOSU) ══════════════════ */}
      <section className="hx hx-simple">
        <div className="hx-grain" aria-hidden="true" />

        <div className="hx-inner hx-simple-inner">
          <div className="hx-hero-v3-grid">
            {/* Sol (Masaüstü) / Üst (Mobil): Kimlik, Güven Rozetleri, Sakin Alt Başlık ve 2 Net Ana Buton */}
            <div className="hx-hero-v3-copy">
              {/* Kimlik ve Güven Başlığı */}
              <div className="hx-trust-card hx-rise" style={{ '--d': '0ms' } as React.CSSProperties}>
                <div className="hx-trust-top">
                  <div className="hx-psych-avatar">
                    <Image
                      src={heroSettings.slide1.bgImage || '/pskfurkanmanav.jpeg'}
                      alt="Psikolog Furkan Manav"
                      fill
                      priority
                      sizes="68px"
                      style={{ objectFit: 'cover', objectPosition: 'center 16%' }}
                    />
                  </div>
                  <div className="hx-trust-title-wrap">
                    <h1 className="hx-psych-heading">Psikolog Furkan Manav</h1>
                    <Link href="/ben-kimim" className="hx-trust-bio-link">
                      <span>Hakkımda</span>
                      <ArrowUpRight size={13} strokeWidth={1.7} />
                    </Link>
                  </div>
                </div>

                <ul className="hx-trust-badges" aria-label="Temel Bilgiler">
                  <li>
                    <Heart size={15} strokeWidth={1.8} />
                    <span>Varoluşçu ve Psikanalitik Yaklaşım</span>
                  </li>
                  <li>
                    <MapPin size={15} strokeWidth={1.8} />
                    <span>Çankaya&apos;da bulunan ofisimizde yüz yüze ve online görüşme</span>
                  </li>
                  <li>
                    <Lock size={15} strokeWidth={1.8} />
                    <span>%100 Gizlilik · Yetişkin Bireysel Görüşme</span>
                  </li>
                </ul>
              </div>

              {/* Duygusal Bağ Kuran Sakin Alt Başlık */}
              <p className="hx-empathy-lede hx-rise" style={{ '--d': '60ms' } as React.CSSProperties}>
                Nereden başlayacağınızı bilmiyorsanız tek başınıza çözmek zorunda değilsiniz. Karar vermeden önce 15 dakikalık ücretsiz ön görüşmede tanışabilir, sürecin size uygun olup olmadığına birlikte bakabiliriz.
              </p>

              {/* Baskısız ve Net 2 Ana Buton */}
              <div className="hx-cta-stack hx-rise" style={{ '--d': '110ms' } as React.CSSProperties}>
                <div className="hx-cta-item">
                  <a
                    href={whatsappIntroUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-source="hero_primary_whatsapp"
                    className="hx-cta-wa"
                  >
                    <WhatsAppIcon />
                    <span>WhatsApp&apos;tan Yaz — 15 Dk Ücretsiz Ön Görüşme</span>
                  </a>
                </div>

                <div className="hx-cta-item">
                  <a
                    href="tel:+905078751503"
                    data-track-source="hero_primary_call"
                    className="hx-cta-call"
                  >
                    <Phone size={18} strokeWidth={2} />
                    <span>Hemen Ara · 0507 875 15 03</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Sağ (Masaüstü) / Butonların Altı (Mobil): Tanıtım Videosu */}
            <div className="hx-hero-v3-media hx-rise" style={{ '--d': '140ms' } as React.CSSProperties}>
              <p className="hx-video-heading">Başlamadan Önce Beni 30 Saniyede Tanıyın</p>
              <div className="hx-local-video-shell">
                <video
                  ref={heroVideoRef}
                  src="/videos/hero-intro.mp4"
                  poster="/video-covers/6fmxBmSzsDM.jpg"
                  autoPlay
                  muted={isHeroMuted}
                  loop
                  playsInline
                  preload="auto"
                  className="hx-local-video"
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
          </div>
        </div>
      </section>

      {/* ══════════════════ SÜREÇ NASIL İŞLİYOR? + ÇALIŞMA KONULARI ══════════════════ */}
      <section className="hm-section hm-process-section" aria-labelledby="process-heading">
        <div className="hm-wrap">
          <div className="hm-sec-bar">
            <span className="hm-sec-label">Şeffaf Görüşme Süreci</span>
            <span className="hm-sec-rule" aria-hidden="true" />
            <span className="hm-sec-meta">Çankaya, Ankara · Online</span>
          </div>

          <div className="hm-process-head">
            <h2 id="process-heading" className="hm-sec-title">Süreç Nasıl İşliyor?</h2>
            <p className="hm-sec-sub">
              İlk adımı atarken belirsizlik yaşamamanız için görüşme sürecini üç sade adımda planlıyoruz.
            </p>
          </div>

          <div className="hm-process-grid">
            {PROCESS_STEPS.map((item) => {
              const IconComp = item.icon;
              return (
                <article key={item.step} className="hm-process-card">
                  <div className="hm-process-card-top">
                    <span className="hm-process-step-pill">{item.step}</span>
                    <IconComp size={18} strokeWidth={1.7} className="hm-process-icon" />
                  </div>
                  <h3 className="hm-process-card-title">{item.title}</h3>
                  <p className="hm-process-card-desc">{item.desc}</p>
                </article>
              );
            })}
          </div>

          {/* Hangi Konularda ve Ekollerde Görüşebilirsiniz? — Kompakt Tıklanabilir Etiketler */}
          <div className="hm-topics-box">
            <div className="hm-topics-header">
              <h3 className="hm-topics-title">Hangi Konularda ve Ekollerde Görüşebilirsiniz?</h3>
              <p className="hm-topics-sub">
                Size yakın gelen terapi ekolüne veya çalışma konusuna dokunarak doğrudan WhatsApp üzerinden ön görüşme sorabilirsiniz.
              </p>
            </div>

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

            <a
              href={whatsappFeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track-source="hero_fee_inquiry_whatsapp"
              className="hm-fee-link"
            >
              <span>Seans ücreti ve müsait randevu saatleri için WhatsApp&apos;tan hızlıca bilgi alabilirsiniz</span>
              <ArrowRight size={15} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════ I — HAKKIMDA & YAKLAŞIM ══════════════════ */}
      <section className="hm-section hm-about">
        <div className="hm-wrap">
          <div className="hm-sec-bar">
            <span className="hm-sec-label">{aboutSettings.eyebrow || 'Hakkımda'}</span>
            <span className="hm-sec-rule" aria-hidden="true" />
            <span className="hm-sec-meta">Varoluşçu · Psikanalitik yönelim</span>
          </div>

          <div className="hm-about-grid">
            {/* Sol Sütun: Portre Levhası & Çalışma Alanları */}
            <div className="hm-about-left">
              <figure className="hm-about-figure">
                <div className="hm-about-img-box">
                  <img
                    src={aboutSettings.image || '/pskfurkanmanav.jpeg'}
                    alt={aboutSettings.name || 'Psikolog Furkan Manav'}
                  />
                </div>
                <figcaption className="hm-about-caption">
                  <span>{aboutSettings.name || 'Psikolog Furkan Manav'}</span>
                  <span>Çankaya · Online</span>
                </figcaption>
              </figure>
            </div>

            {/* Sağ Sütun: Monografi & Yaklaşım Metni */}
            <div className="hm-about-right">
              {aboutSettings.name && (
                <h2 className="hm-about-name">{aboutSettings.name}</h2>
              )}
              {aboutSettings.title && (
                <p className="hm-about-role">{aboutSettings.title}</p>
              )}

              <div className="hm-about-paragraphs">
                {aboutSettings.paragraph1 && <p>{aboutSettings.paragraph1}</p>}
                {aboutSettings.paragraph2 && <p>{aboutSettings.paragraph2}</p>}
              </div>

              {aboutSettings.quote && (
                <blockquote className="hm-about-quote">
                  <p>“{aboutSettings.quote.replace(/^["“”']+|["“”']+$/g, '')}”</p>
                </blockquote>
              )}

              <div className="hm-about-pillars">
                <div className="hm-pillar-item">
                  <span className="hm-pillar-no">01</span>
                  <div>
                    <strong>Varoluşçu Sorgulama</strong>
                    <span>Kaygı, özgürlük, anlam arayışı ve yaşam sorumluluğu üzerine derinlikli çalışma.</span>
                  </div>
                </div>
                <div className="hm-pillar-item">
                  <span className="hm-pillar-no">02</span>
                  <div>
                    <strong>Psikanalitik Dinleme</strong>
                    <span>Bilinçdışı süreçler, tekrarlayan ilişki örüntüleri, rüyalar ve aktarım dinamikleri.</span>
                  </div>
                </div>
              </div>

              <div className="hm-about-actions">
                {aboutSettings.primaryBtnText && (
                  <Link href={aboutSettings.primaryBtnLink || '/ben-kimim'} className="hm-btn-dark">
                    <span>{aboutSettings.primaryBtnText}</span>
                    <ArrowRight size={15} strokeWidth={1.6} />
                  </Link>
                )}
                {aboutSettings.secondaryBtnText && (
                  <Link href={aboutSettings.secondaryBtnLink || '/iletisim'} className="hm-btn-outline">
                    <span>{aboutSettings.secondaryBtnText}</span>
                    <ArrowUpRight size={15} strokeWidth={1.6} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ II — SON YAZILARIM (EDİTORYAL SEÇKİ) ══════════════════ */}
      {latestArticles.length > 0 && (
        <section className="hm-section hm-articles">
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
