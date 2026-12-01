export interface HeroSlide1 {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  titlePart3: string;
  description: string;
  consultBadge: string;
  consultText: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  primaryBtnBadge: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
  searchPlaceholder: string;
  bgImage: string;
  videoId: string;
  videoTitle: string;
}

export interface HeroSlide2 {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  titlePart3: string;
  description: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  primaryBtnBadge: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
  bgImage: string;
  highlight1Title: string;
  highlight1Desc: string;
  highlight2Title: string;
  highlight2Desc: string;
  highlight3Title: string;
  highlight3Desc: string;
}

export interface HeroSettings {
  version?: number;
  autoSlide: boolean;
  slideInterval: number;
  slide1: HeroSlide1;
  slide2: HeroSlide2;
}

export const DEFAULT_HERO_WHATSAPP_URL =
  'https://wa.me/905078751503?text=Merhaba%20Furkan%20Bey%2C%2015%20dakikal%C4%B1k%20%C3%BCcretsiz%20%C3%B6n%20g%C3%B6r%C3%BC%C5%9Fme%20ve%20psikoterapi%20randevusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.';

export const DEFAULT_HERO_SETTINGS: HeroSettings = {
  version: 2,
  autoSlide: false,
  slideInterval: 20,
  slide1: {
    eyebrow: 'Psikolog Furkan Manav · Varoluşçu ve Psikanalitik Psikoterapi',
    titlePart1: 'Kendinizi Anlama',
    titlePart2: 'Yolculuğuna',
    titlePart3: 'İlk Adımı Atın',
    description:
      'Yetişkinlere yönelik bireysel psikoterapi sürecinde; kaygı, tekrarlayan ilişki örüntüleri ve iç dünyanızdaki soruları güvenli, etik ve derinlikli bir çerçevede birlikte çalışıyoruz.',
    consultBadge: 'Ücretsiz Ön Görüşme · 15 Dakika',
    consultText:
      'Terapi sürecine başlamadan önce tanışmak, ihtiyacınızı değerlendirmek ve çalışma çerçevemizi konuşmak için 15 dakikalık ücretsiz ön görüşme planlayabilirsiniz.',
    primaryBtnText: 'Ücretsiz Ön Görüşme Planla',
    primaryBtnLink: DEFAULT_HERO_WHATSAPP_URL,
    primaryBtnBadge: '15 dk Ücretsiz',
    secondaryBtnText: 'Randevu ve İletişim Formu',
    secondaryBtnLink: '/iletisim',
    searchPlaceholder: 'Yazılar, SSS ve konularda ara...',
    bgImage: '/pskfurkanmanav.jpeg',
    videoId: '6fmxBmSzsDM',
    videoTitle: 'Terapinin Esas Belirleyicisi',
  },
  slide2: {
    eyebrow: 'TOPLULUK VE PSİKOLOJİ FORUMU',
    titlePart1: 'Sorularınızı Sorun,',
    titlePart2: 'Birlikte',
    titlePart3: 'Keşfedelim',
    description:
      'Psikolojiye, ilişkilere ve içsel dünyanıza dair merak ettiğiniz her şeyi foruma taşıyın.',
    primaryBtnText: 'Foruma Katıl',
    primaryBtnLink: '/forum',
    primaryBtnBadge: 'CANLI',
    secondaryBtnText: 'Tartışmaları İncele',
    secondaryBtnLink: '/forum',
    bgImage: '',
    highlight1Title: 'Uzman ve Topluluk Rehberliği',
    highlight1Desc: 'Merak ettiğin sorulara psikolog ve topluluk bakış açısıyla yanıt al.',
    highlight2Title: 'Gizlilik ve Güvenli Alan',
    highlight2Desc: 'Anonim veya profilinle özgürce soru sor, iç dünyanı paylaş.',
    highlight3Title: 'Aktif Tartışmalar ve Paylaşım',
    highlight3Desc: 'Rüya analizleri, varoluşsal kaygılar ve ilişki dinamikleri üzerine sohbetler.',
  },
};

export function extractYouTubeVideoId(input?: string): string {
  if (!input) return DEFAULT_HERO_SETTINGS.slide1.videoId;
  const trimmed = input.trim();
  if (!trimmed) return DEFAULT_HERO_SETTINGS.slide1.videoId;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const patterns = [
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = trimmed.match(p);
    if (m?.[1]) return m[1];
  }
  return DEFAULT_HERO_SETTINGS.slide1.videoId;
}
