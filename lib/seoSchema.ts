import { OFFICE_MAPS_URL } from './office';

export const SITE_URL = 'https://pskfurkanmanav.com';

export const SAME_AS_LINKS = [
  'https://www.instagram.com/pskfurkanmanav/',
  'https://www.youtube.com/@pskfurkanmanav',
  'https://www.linkedin.com/in/pskfurkanmanav/',
];

export interface CoreFaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path?: string;
}

export interface VideoSchemaInput {
  id: string;
  title: string;
  youtubeId: string;
  description?: string;
  uploadDate?: string;
  duration?: string;
}

export const CORE_FAQ_ITEMS: CoreFaqItem[] = [
  {
    question: "Ankara Çankaya'da psikolog görüşmeleri nasıl işler?",
    answer:
      "Çankaya'da bulunan ofisimizde gerçekleştirilen yüz yüze yetişkin bireysel görüşmeleri, mesleki etik ilkeler ve tam gizlilik çerçevesinde 45 dakikalık seanslar halinde yürütülür. Görüşme sıklığı, danışanın ihtiyacına göre genellikle haftada bir veya iki kez olacak şekilde birlikte planlanır.",
  },
  {
    question: 'Online görüşme ile yüz yüze görüşme arasında fark var mı?',
    answer:
      "Online ve yüz yüze görüşmeler aynı 45 dakikalık çerçeve, gizlilik ilkeleri ve varoluşçu-psikanalitik yaklaşım zeminiyle ilerler. Online psikolojik görüşmeler, Ankara dışından, Türkiye'nin farklı şehirlerinden veya yurt dışından düzenli katılım sağlamak isteyen yetişkinler için konum bağımsız erişim sunar.",
  },
  {
    question: '15 dakikalık ön görüşme nasıl planlanır?',
    answer:
      "Sürece başlamadan önce tanışmak, ihtiyacınızı ve beklentilerinizi konuşmak için 15 dakikalık ücretsiz ön görüşme yapılmaktadır. +90 507 875 15 03 numarasını arayarak, WhatsApp üzerinden yazarak veya iletişim formunu doldurarak ön görüşme zamanınızı kolayca planlayabilirsiniz.",
  },
  {
    question: 'Yetişkin bireysel görüşmelerde hangi konularla çalışılmaktadır?',
    answer:
      'Yetişkinlere yönelik bireysel psikolojik destek sürecinde kaygı ve anksiyete, depresif süreçler, ilişki ve bağlanma sorunları, yaşam krizleri, anlam arayışı, stres yönetimi, yas, duygusal yeme ve benlik süreçleri üzerine çalışılmaktadır.',
  },
  {
    question: 'Randevu ve seans bilgisi nasıl alınır?',
    answer:
      'Randevu oluşturmak, uygun gün ve saatleri öğrenmek veya seans süreci hakkında bilgi almak için +90 507 875 15 03 numarasından doğrudan arayabilir, WhatsApp üzerinden mesaj gönderebilir ya da pskfurkanmanav.com/iletisim sayfasındaki formu iletebilirsiniz.',
  },
];

export const CORE_VIDEO_CATALOG: VideoSchemaInput[] = [
  { id: 'ueOW9XED0DA', title: 'İnsan Fark Edemediği Tekrarı Kaderi Zanneder', youtubeId: 'ueOW9XED0DA', uploadDate: '2026-12-05T12:00:00+03:00', duration: 'PT55S' },
  { id: 'vMqVipY7zVM', title: 'Modern Dünyanın Getirdiği Psikoloji Ekolleri', youtubeId: 'vMqVipY7zVM', uploadDate: '2026-11-20T12:00:00+03:00', duration: 'PT58S' },
  { id: 'qrttUFp0eEg', title: 'Duyu Hassasiyeti', youtubeId: 'qrttUFp0eEg', uploadDate: '2026-11-18T12:00:00+03:00', duration: 'PT52S' },
  { id: 'O7tneYILgkQ', title: 'Kapalı Havanın Psikolojimize Etkisi', youtubeId: 'O7tneYILgkQ', uploadDate: '2026-11-15T12:00:00+03:00', duration: 'PT50S' },
  { id: '6fmxBmSzsDM', title: 'Terapinin Esas Belirleyicisi', youtubeId: '6fmxBmSzsDM', uploadDate: '2026-11-12T12:00:00+03:00', duration: 'PT54S' },
  { id: 'ABmIev4nIkg', title: 'Mitomani Nedir?', youtubeId: 'ABmIev4nIkg', uploadDate: '2026-11-10T12:00:00+03:00', duration: 'PT56S' },
  { id: 'h6QcOFJXhEk', title: 'İyileşmek, Yüzleşmenin Yan Etkisidir', youtubeId: 'h6QcOFJXhEk', uploadDate: '2026-11-08T12:00:00+03:00', duration: 'PT52S' },
  { id: 'MqNcDuOdAN4', title: 'Psikanaliz ve Tedavi?', youtubeId: 'MqNcDuOdAN4', uploadDate: '2026-11-05T12:00:00+03:00', duration: 'PT58S' },
  { id: 'mwlGa5M92hQ', title: 'Sınırda Bağlanma', youtubeId: 'mwlGa5M92hQ', uploadDate: '2026-11-02T12:00:00+03:00', duration: 'PT53S' },
  { id: 'AIDZ4MFxPhQ', title: 'İlk Başka', youtubeId: 'AIDZ4MFxPhQ', uploadDate: '2026-10-30T12:00:00+03:00', duration: 'PT55S' },
  { id: '3f2Z7V_uaH8', title: 'Duygusal Yeme', youtubeId: '3f2Z7V_uaH8', uploadDate: '2026-10-28T12:00:00+03:00', duration: 'PT51S' },
  { id: '4PL2GaHwm5E', title: 'Kaygı Özgürlüğün Baş Dönmesidir', youtubeId: '4PL2GaHwm5E', uploadDate: '2026-10-25T12:00:00+03:00', duration: 'PT57S' },
  { id: 'AutXH_X1_bQ', title: 'Yapay Zekadan Terapist Olur mu?', youtubeId: 'AutXH_X1_bQ', uploadDate: '2026-10-22T12:00:00+03:00', duration: 'PT59S' },
  { id: '0IOo2TBCFIo', title: 'Travmasız Çocukluk Mümkün mü?', youtubeId: '0IOo2TBCFIo', uploadDate: '2026-10-20T12:00:00+03:00', duration: 'PT54S' },
  { id: '0ZGO5Z6kMWM', title: 'Psikolojik Manipülasyon', youtubeId: '0ZGO5Z6kMWM', uploadDate: '2026-10-18T12:00:00+03:00', duration: 'PT52S' },
  { id: 'N7NxQbUArsM', title: 'Pasif Agresif Tutumlar', youtubeId: 'N7NxQbUArsM', uploadDate: '2026-10-15T12:00:00+03:00', duration: 'PT50S' },
  { id: '6iWdKTNOWJU', title: 'Terapide Aktarım', youtubeId: '6iWdKTNOWJU', uploadDate: '2026-10-12T12:00:00+03:00', duration: 'PT56S' },
  { id: 'kEDKyzGEWt4', title: 'İlişki Döngüsü', youtubeId: 'kEDKyzGEWt4', uploadDate: '2026-10-10T12:00:00+03:00', duration: 'PT53S' },
  { id: '-Z1pEXOcyt8', title: 'Aşırı İstemek', youtubeId: '-Z1pEXOcyt8', uploadDate: '2026-10-08T12:00:00+03:00', duration: 'PT51S' },
  { id: 'k4Vvc95RO-o', title: 'İnsanı Bastırdıkları Yönetir', youtubeId: 'k4Vvc95RO-o', uploadDate: '2026-10-05T12:00:00+03:00', duration: 'PT55S' },
  { id: 'Y5GIkYguVv8', title: 'Nasıl Mutlu Oluruz?', youtubeId: 'Y5GIkYguVv8', uploadDate: '2026-10-02T12:00:00+03:00', duration: 'PT54S' },
  { id: '0rFsbd7v3Do', title: 'Aşırı Düşünme (Overthinking)', youtubeId: '0rFsbd7v3Do', uploadDate: '2026-09-28T12:00:00+03:00', duration: 'PT56S' },
  { id: 'GXtl4K1_ARM', title: 'Serbest Çağrışım', youtubeId: 'GXtl4K1_ARM', uploadDate: '2026-09-25T12:00:00+03:00', duration: 'PT52S' },
  { id: 'ylLFvU5j9Kk', title: 'Hayatın Bir Anlamı Var mıdır?', youtubeId: 'ylLFvU5j9Kk', uploadDate: '2026-09-22T12:00:00+03:00', duration: 'PT58S' },
  { id: 'Y8in1KIUceg', title: 'Bilinçdışı', youtubeId: 'Y8in1KIUceg', uploadDate: '2026-09-18T12:00:00+03:00', duration: 'PT53S' },
  { id: '5RqlJYyZB_E', title: 'Paradoksal Niyet', youtubeId: '5RqlJYyZB_E', uploadDate: '2026-09-15T12:00:00+03:00', duration: 'PT55S' },
];

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Psikolog Furkan Manav',
    alternateName: 'Psk. Furkan Manav',
    url: `${SITE_URL}/`,
    inLanguage: 'tr-TR',
    publisher: { '@id': `${SITE_URL}/#person` },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      ...(item.path ? { item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}` } : {}),
    })),
  };
}

export function buildHeroVideoSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${SITE_URL}/#hero-intro-video`,
    name: 'Psikolog Furkan Manav — 30 Saniyede Tanıtım',
    description:
      "Psikolog Furkan Manav ile Ankara Çankaya'da bulunan ofisimizde yüz yüze ve online yetişkin bireysel psikolojik destek süreci, varoluşçu ve psikanalitik yaklaşım tanıtımı.",
    thumbnailUrl: [`${SITE_URL}/video-covers/6fmxBmSzsDM.jpg`],
    uploadDate: '2026-12-01T12:00:00+03:00',
    duration: 'PT30S',
    contentUrl: `${SITE_URL}/videos/hero-intro.mp4`,
    embedUrl: `${SITE_URL}/`,
    inLanguage: 'tr-TR',
    publisher: { '@id': `${SITE_URL}/#person` },
  };
}

export function buildVideosGraphSchema(videos: VideoSchemaInput[] = CORE_VIDEO_CATALOG) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/videolarim#webpage`,
        url: `${SITE_URL}/videolarim`,
        name: 'Videolarım | Psikolog Furkan Manav',
        description:
          'Psikolog Furkan Manav tarafından psikoloji, psikanaliz, kaygı, ilişkiler ve varoluşsal meseleler üzerine hazırlanan kısa videolar.',
        inLanguage: 'tr-TR',
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/videolarim#list`,
        numberOfItems: videos.length,
        itemListElement: videos.map((v, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'VideoObject',
            name: v.title,
            description:
              v.description ||
              `Psikolog Furkan Manav tarafından hazırlanan "${v.title}" konulu kısa psikoloji ve psikanaliz anlatımı.`,
            thumbnailUrl: [`${SITE_URL}/video-covers/${v.youtubeId}.jpg`],
            uploadDate: v.uploadDate || '2026-11-01T12:00:00+03:00',
            duration: v.duration || 'PT55S',
            embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
            contentUrl: `https://www.youtube.com/shorts/${v.youtubeId}`,
            url: `${SITE_URL}/videolarim?id=${v.youtubeId}`,
            inLanguage: 'tr-TR',
            publisher: { '@id': `${SITE_URL}/#person` },
          },
        })),
      },
      buildBreadcrumbSchema([
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Videolarım', path: '/videolarim' },
      ]),
    ],
  };
}

export function buildServiceSchema(params: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  areaServed: string[];
}) {
  const fullUrl = `${SITE_URL}${params.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${fullUrl}#service`,
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: fullUrl,
    provider: { '@id': `${SITE_URL}/#business` },
    areaServed: params.areaServed.map((area) => ({
      '@type': area === 'Türkiye' ? 'Country' : area === 'Ankara' ? 'City' : 'AdministrativeArea',
      name: area,
    })),
    availableChannel: [
      {
        '@type': 'ServiceChannel',
        serviceLocation: {
          '@type': 'Place',
          name: 'Kiron Psikolojik Danışmanlık Merkezi, Çankaya/Ankara',
          hasMap: OFFICE_MAPS_URL,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Çukurambar, Öğretmenler Cd. Kardelen Apartmanı D:5/5',
            postalCode: '06530',
            addressLocality: 'Çankaya',
            addressRegion: 'Ankara',
            addressCountry: 'TR',
          },
        },
      },
      {
        '@type': 'ServiceChannel',
        serviceUrl: fullUrl,
        servicePhone: '+905078751503',
      },
    ],
  };
}

export function buildPersonAndBusinessGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Psikolog Furkan Manav',
        alternateName: 'Psk. Furkan Manav',
        url: `${SITE_URL}/`,
        inLanguage: 'tr-TR',
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Psikolog Furkan Manav',
        alternateName: 'Furkan Manav',
        jobTitle: 'Psikolog',
        url: SITE_URL,
        image: `${SITE_URL}/pskfurkanmanav.jpeg`,
        telephone: '+905078751503',
        email: 'pskfurkan.manav@gmail.com',
        knowsAbout: [
          'Bireysel Psikolojik Destek',
          'Online Psikolog Görüşmesi',
          'Varoluşçu Psikoterapi',
          'Psikanalitik Yaklaşım',
          'Kaygı ve Anksiyete',
          'İlişki ve Bağlanma Sorunları',
        ],
        sameAs: SAME_AS_LINKS,
        description:
          "Psikolog Furkan Manav; Ankara Çankaya'da bulunan ofisimizde yüz yüze ve tüm Türkiye'ye online yetişkin bireysel psikolojik destek sunar.",
        worksFor: { '@id': `${SITE_URL}/#business` },
      },
      {
        '@type': ['Psychologist', 'LocalBusiness', 'MedicalBusiness'],
        '@id': `${SITE_URL}/#business`,
        name: 'Psikolog Furkan Manav',
        image: `${SITE_URL}/pskfurkanmanav.jpeg`,
        url: SITE_URL,
        telephone: '+905078751503',
        email: 'pskfurkan.manav@gmail.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Çukurambar, Öğretmenler Cd. Kardelen Apartmanı D:5/5',
          postalCode: '06530',
          addressLocality: 'Çankaya',
          addressRegion: 'Ankara',
          addressCountry: 'TR',
        },
        hasMap: OFFICE_MAPS_URL,
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Çankaya' },
          { '@type': 'City', name: 'Ankara' },
          { '@type': 'Country', name: 'Türkiye' },
        ],
        serviceType: [
          'Bireysel Psikolojik Destek',
          'Online Psikolog Görüşmesi',
          'Yüz Yüze Psikolog Görüşmesi',
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday'],
            opens: '10:00',
            closes: '14:00',
          },
        ],
        description:
          "Ankara Çankaya'da bulunan ofisimizde yüz yüze ve online yetişkin bireysel psikolojik destek. Varoluşçu ve psikanalitik yaklaşım, 15 dakikalık ücretsiz ön görüşme.",
      },
    ],
  };
}

export function buildFaqPageSchema(items: CoreFaqItem[] = CORE_FAQ_ITEMS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildProfilePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/ben-kimim`,
    name: 'Hakkımda | Psikolog Furkan Manav',
    mainEntity: { '@id': `${SITE_URL}/#person` },
  };
}

export function buildContactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${SITE_URL}/iletisim`,
    name: 'İletişim ve Randevu | Psikolog Furkan Manav',
    description:
      "Psikolog Furkan Manav ile Ankara Çankaya'da bulunan ofisimizde yüz yüze veya online görüşme ve 15 dakikalık ücretsiz ön görüşme için iletişim bilgileri.",
    mainEntity: { '@id': `${SITE_URL}/#business` },
  };
}
