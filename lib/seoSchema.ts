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

export const CORE_FAQ_ITEMS: CoreFaqItem[] = [
  {
    question: "Ankara Çankaya'da psikolog görüşmeleri nasıl işler?",
    answer:
      "Ankara Çankaya'da gerçekleştirilen yüz yüze yetişkin bireysel görüşmeleri, mesleki etik ilkeler ve tam gizlilik çerçevesinde 45 dakikalık seanslar halinde yürütülür. Görüşme sıklığı, danışanın ihtiyacına göre genellikle haftada bir veya iki kez olacak şekilde birlikte planlanır.",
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

export function buildPersonAndBusinessGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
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
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Bülent Ecevit Üniversitesi',
        },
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
          "Psikolog Furkan Manav; Ankara Çankaya'da yüz yüze ve tüm Türkiye'ye online yetişkin bireysel psikolojik destek sunar.",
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
        priceRange: '$$',
        sameAs: SAME_AS_LINKS,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Çankaya',
          addressRegion: 'Ankara',
          addressCountry: 'TR',
        },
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
          "Ankara Çankaya'da yüz yüze ve online yetişkin bireysel psikolojik destek. Varoluşçu ve psikanalitik yaklaşım, 15 dakikalık ücretsiz ön görüşme.",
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
      "Psikolog Furkan Manav ile Ankara Çankaya'da yüz yüze veya online görüşme ve 15 dakikalık ücretsiz ön görüşme için iletişim bilgileri.",
    mainEntity: { '@id': `${SITE_URL}/#business` },
  };
}
