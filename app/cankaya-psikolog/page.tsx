import { Metadata } from 'next';
import SeoLandingPage from '@/components/SeoLandingPage';
import { SITE_URL } from '@/lib/seoSchema';

const PAGE_URL = `${SITE_URL}/cankaya-psikolog`;

export const metadata: Metadata = {
  title: {
    absolute: 'Çankaya Psikolog | Psikolog Furkan Manav — Ankara Bireysel Görüşme',
  },
  description:
    "Çankaya'da bulunan ofisimizde yüz yüze yetişkin bireysel psikolojik destek. Psikolog Furkan Manav ile varoluşçu ve psikanalitik yaklaşım, 45 dakikalık seanslar ve 15 dakikalık ücretsiz ön görüşme.",
  keywords: [
    'çankaya psikolog',
    'ankara çankaya psikolog',
    'çankaya yüz yüze psikolog',
    'çankaya yetişkin psikolog',
    'çankaya bireysel terapi',
    'psikolog furkan manav',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Çankaya Psikolog | Psikolog Furkan Manav — Ankara Bireysel Görüşme',
    description:
      "Çankaya'da bulunan ofisimizde tam gizlilikle yürütülen 45 dakikalık yetişkin bireysel görüşmeler ve 15 dakikalık ücretsiz ön görüşme.",
    url: PAGE_URL,
    type: 'website',
    locale: 'tr_TR',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Çankaya Psikolog Furkan Manav' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Çankaya Psikolog | Psikolog Furkan Manav — Ankara Bireysel Görüşme',
    description:
      "Çankaya'da bulunan ofisimizde yüz yüze yetişkin bireysel psikolojik destek. 15 dakikalık ücretsiz ön görüşme.",
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
};

export default function CankayaPsikologPage() {
  return (
    <SeoLandingPage
      slug="cankaya_psikolog"
      path="/cankaya-psikolog"
      eyebrow="Çankaya, Ankara · Yüz Yüze Bireysel Görüşme"
      placeLabel="Çankaya Ofisimiz · Online"
      h1="Çankaya Psikolog: Yüz Yüze Yetişkin Bireysel Psikolojik Destek"
      heroLede="Çankaya'da bulunan ofisimizde sakin, mahrem ve yargısız bir görüşme alanında kendi hızınızda ilerleyebilirsiniz. Başlamadan önce 15 dakikalık ücretsiz ön görüşme ile tanışabiliriz."
      whatsappText="Merhaba Furkan Bey, Çankaya'da bulunan ofisinizde yüz yüze görüşme ve 15 dakikalık ücretsiz ön görüşme için bilgi almak istiyorum."
      serviceName="Çankaya Yüz Yüze Yetişkin Bireysel Psikolojik Destek"
      serviceType="Yüz Yüze Psikolog Görüşmesi"
      serviceDescription="Ankara Çankaya'da bulunan ofisimizde Psikolog Furkan Manav ile varoluşçu ve psikanalitik yaklaşımla 45 dakikalık yetişkin bireysel görüşmeler."
      areaServed={['Çankaya', 'Ankara']}
      breadcrumbs={[
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Ankara Psikolog', path: '/ankara-psikolog' },
        { name: 'Çankaya Psikolog', path: '/cankaya-psikolog' },
      ]}
      sections={[
        {
          heading: "Çankaya'da Bulunan Ofisimizde Yüz Yüze Görüşme Deneyimi",
          paragraphs: [
            "Yüz yüze psikolojik görüşme, günlük koşturmacanın dışına çıkıp yalnızca kendi iç dünyanıza ayrılmış fiziksel bir eşikten geçmek anlamına gelir. Çankaya'da bulunan ofisimizde gerçekleştirilen bireysel görüşmeler, kesintisiz dikkat, ses yalıtımlı mahremiyet ve sakin bir karşılaşma zemini gözetilerek planlanır.",
            "Pek çok danışan için seansa gidiş ve dönüş yolu bile zihnin konuşulanları sindirdiği önemli bir geçiş aralığıdır. Çankaya'nın merkezi konumu sayesinde iş çıkışı veya hafta sonu saatlerinde düzenli katılım sağlamak kolaylaşır.",
          ],
        },
        {
          heading: 'Yüz Yüze Görüşmeler Kimler İçin Daha Uygun Olabilir?',
          paragraphs: [
            "Hem yüz yüze hem online görüşmeler aynı etik ilkeler ve 45 dakikalık seans çerçevesiyle ilerler. Ancak bazı durumlarda ofis ortamında bir araya gelmek danışana ek bir konfor sunar:",
          ],
          bullets: [
            {
              title: 'Evde veya İş Yerinde Mahremiyet Bulamayanlar',
              text: 'Kendi yaşam alanında yalnız kalıp rahatça konuşmakta zorlanan yetişkinler için ofis ortamı tam gizlilik sağlar.',
            },
            {
              title: 'Ekran Yorgunluğu Yaşayanlar',
              text: 'Gün boyu bilgisayar başında çalışan ve seansını ekrandan uzak, doğrudan insani temasla yapmak isteyenler.',
            },
            {
              title: 'Bedensel İfadeye ve Sessizliğe Alan Açmak İsteyenler',
              text: 'Psikanalitik ve varoluşçu dinlemede odadaki atmosfer, duraksamalar ve doğrudan karşılaşma süreci derinleştirir.',
            },
          ],
        },
        {
          heading: 'Randevu, 45 Dakikalık Çerçeve ve Gizlilik İlkeleri',
          paragraphs: [
            "Görüşmeler önceden planlanan randevu saatlerinde, her danışana özel ayrılmış 45 dakikalık zaman dilimlerinde yapılır. Sürece başlamadan önce 15 dakikalık ücretsiz ön görüşme ile hem iletişim dilini tanıyabilir hem de uygun gün ve saatleri öğrenebilirsiniz.",
            "Yüz yüze başlanan bir süreçte şehir dışına çıkmanız veya hasta olmanız gibi istisnai haftalarda görüşmenizi kesintiye uğratmadan online olarak sürdürme esnekliği de mevcuttur. Paylaştığınız tüm bilgiler mesleki etik ve gizlilik kuralları kapsamında saklı tutulur.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Çankaya'da bulunan ofisinizde randevusuz görüşme yapılıyor mu?",
          answer:
            'Hayır. Her danışanın mahremiyetini ve seans düzenini korumak adına tüm görüşmeler önceden randevu planlanarak yürütülür.',
        },
        {
          question: 'Yüz yüze seanslar kaç dakika sürer?',
          answer:
            'Yetişkin bireysel görüşmeleri standart psikanalitik çerçeveye uygun olarak 45 dakika sürer.',
        },
        {
          question: 'Yüz yüze başladıktan sonra gerektiğinde online devam edebilir miyim?',
          answer:
            'Evet. Seyahat, hastalık veya yoğunluk dönemlerinde sürecin aksamaması için ilgili haftalarda online görüntülü görüşme seçeneği kullanılabilir.',
        },
        {
          question: 'İlk görüşmeye gelmeden önce nasıl iletişim kurabilirim?',
          answer:
            '+90 507 875 15 03 numarasından doğrudan arayabilir, WhatsApp üzerinden yazabilir veya iletişim formunu doldurarak 15 dakikalık ücretsiz ön görüşme planlayabilirsiniz.',
        },
      ]}
      relatedLinks={[
        {
          href: '/ankara-psikolog',
          label: 'Ankara Psikolog',
          desc: "Ankara geneli yetişkin bireysel psikolojik destek ve süreç rehberi.",
        },
        {
          href: '/kaygi-ve-iliski-destegi-ankara',
          label: 'Ankara Kaygı ve İlişki Desteği',
          desc: 'Kaygı, panik hali, sınır koyma ve bağlanma sorunları üzerine çalışma.',
        },
        {
          href: '/online-psikolog',
          label: 'Online Psikolog',
          desc: 'Evden veya dilediğiniz sessiz ortamdan 45 dakikalık görüntülü seanslar.',
        },
        {
          href: '/sss/ankara-cankaya-psikolog-secimi',
          label: "Çankaya'da Psikolog Seçerken Nelere Dikkat Edilir?",
          desc: 'Psikolog seçimi, yaklaşım uyumu ve etik çerçeve hakkında detaylı rehber.',
        },
      ]}
    />
  );
}
