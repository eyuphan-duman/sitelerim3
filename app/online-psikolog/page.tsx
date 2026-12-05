import { Metadata } from 'next';
import SeoLandingPage from '@/components/SeoLandingPage';
import { SITE_URL } from '@/lib/seoSchema';

const PAGE_URL = `${SITE_URL}/online-psikolog`;

export const metadata: Metadata = {
  title: {
    absolute: 'Online Psikolog | Psikolog Furkan Manav — 15 Dk Ön Görüşme',
  },
  description:
    "Türkiye'nin her şehrinden ve yurt dışından görüntülü online psikolog görüşmesi. Psikolog Furkan Manav ile varoluşçu ve psikanalitik yaklaşım, 45 dakikalık seanslar ve 15 dakikalık ücretsiz ön görüşme.",
  keywords: [
    'online psikolog',
    'online psikoterapi',
    'online bireysel görüşme',
    'yurt dışı türkçe psikolog',
    'görüntülü psikolog görüşmesi',
    'ücretsiz ön görüşme psikolog',
    'psikolog furkan manav',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Online Psikolog | Psikolog Furkan Manav — 15 Dk Ön Görüşme',
    description:
      'Konumdan bağımsız, tam gizlilik ilkesiyle yürütülen 45 dakikalık görüntülü yetişkin bireysel psikolojik destek.',
    url: PAGE_URL,
    type: 'website',
    locale: 'tr_TR',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Online Psikolog Furkan Manav' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Psikolog | Psikolog Furkan Manav — 15 Dk Ön Görüşme',
    description:
      'Türkiye ve yurt dışından görüntülü yetişkin bireysel psikolojik destek. 15 dakikalık ücretsiz ön görüşme.',
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
};

export default function OnlinePsikologPage() {
  return (
    <SeoLandingPage
      slug="online_psikolog"
      path="/online-psikolog"
      eyebrow="Türkiye ve Yurt Dışı · Görüntülü Bireysel Görüşme"
      placeLabel="Online · 45 Dakika"
      h1="Online Psikolog: Konumdan Bağımsız Yetişkin Bireysel Görüşme"
      heroLede="Ankara dışında, Türkiye'nin farklı bir şehrinde ya da yurt dışında yaşıyorsanız kendi ana dilinizde güvenli ve düzenli bir psikolojik destek sürecini online olarak yürütebilirsiniz."
      whatsappText="Merhaba Furkan Bey, online psikolog görüşmeleri ve 15 dakikalık ücretsiz ön görüşme için bilgi almak istiyorum."
      serviceName="Online Yetişkin Bireysel Psikolojik Destek"
      serviceType="Online Psikolog Görüşmesi"
      serviceDescription="Psikolog Furkan Manav ile tüm Türkiye ve yurt dışından katılabilen yetişkinler için tam gizlilik çerçevesinde 45 dakikalık online görüntülü psikolojik destek."
      areaServed={['Türkiye', 'Ankara', 'Çankaya']}
      breadcrumbs={[
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Hizmetler', path: '/iletisim' },
        { name: 'Online Psikolog', path: '/online-psikolog' },
      ]}
      sections={[
        {
          heading: 'Online Psikolog Görüşmesi Nasıl İşler?',
          paragraphs: [
            "Online psikolojik görüşme, fiziksel mesafeleri ortadan kaldırarak düzenli terapi çerçevesini bulunduğunuz yere taşır. Görüşmeler güvenli görüntülü bağlantı üzerinden, ses ve görüntü kalitesinin korunduğu sakin bir ortamda 45 dakika boyunca yürütülür.",
            "Sürece başlamadan önce yapılan 15 dakikalık ücretsiz ön görüşmede hem bağlantı deneyimini test etmiş olur hem de görüşmek istediğiniz konuyu kısaca paylaşırsınız. Ardından size uygun gün ve saat belirlenerek haftada bir veya iki kez olacak şekilde düzenli akışa geçilir.",
          ],
        },
        {
          heading: 'Kimler Online Görüşmeyi Tercih Ediyor?',
          paragraphs: [
            "Güncel klinik çalışmalar, düzenli çerçeve korunduğunda online görüşmelerin terapötik bağ ve etkililik açısından yüz yüze görüşmelerle eşdeğer sonuçlar sunduğunu göstermektedir. Özellikle şu durumlarda online format önemli kolaylık sağlar:",
          ],
          bullets: [
            {
              title: 'Yurt Dışında Yaşayan Yetişkinler',
              text: 'Duyguların, çocukluk anılarının ve ince nüansların en sahici biçimde ifade edildiği ana dilde (Türkçe) psikolojik destek alma ihtiyacı.',
            },
            {
              title: 'Farklı Şehirlerde Yaşayan veya Sık Seyahat Edenler',
              text: 'İş seyahatleri, taşınma veya şehir değişikliği dönemlerinde görüşme düzenini bozmadan devam edebilme.',
            },
            {
              title: 'Yoğun Çalışma Saatlerine Sahip Olanlar',
              text: 'Trafik ve ulaşım süresi olmadan, gün içinde ayrılan 45 dakikalık sessiz zaman diliminde düzenli katılım.',
            },
            {
              title: 'Kendi Alanında Daha Rahat Konuşanlar',
              text: 'Tanıdık ve güvenli bir odada, yargılanma kaygısı olmadan iç dünyasını açabilme konforu.',
            },
          ],
        },
        {
          heading: 'Verimli ve Gizli Bir Online Seans İçin Öneriler',
          paragraphs: [
            "Online görüşmenin derinliğini koruyan en temel unsur, o 45 dakikalık süreyi yalnızca kendinize ayırmanızdır. Üçüncü kişilerin duyamayacağı kapalı bir odada bulunmanız, mümkünse kulaklık kullanmanız ve telefon bildirimlerini sessize almanız seansa tam odaklanmanıza yardımcı olur.",
            "Görüşmeler kesinlikle kayıt altına alınmaz; yüz yüze görüşmelerde geçerli olan tüm mesleki etik kurallar ve gizlilik sorumluluğu online seanslarda da eksiksiz uygulanır.",
          ],
        },
      ]}
      faqs={[
        {
          question: 'Online psikolog görüşmesi yüz yüze kadar etkili midir?',
          answer:
            'Evet. Aynı 45 dakikalık seans çerçevesi, düzenli görüşme sıklığı ve tam gizlilik sağlandığında online psikolojik görüşmeler yüz yüze görüşmelerle eşdeğer bir derinlik ve etkililik sunar.',
        },
        {
          question: 'Online görüşmeler kayıt altına alınıyor mu?',
          answer:
            'Kesinlikle hayır. Mesleki etik ve tam gizlilik ilkeleri gereği hiçbir online görüşme ses veya görüntü olarak kaydedilmez.',
        },
        {
          question: 'Yurt dışından saat farkıyla nasıl randevu planlanır?',
          answer:
            'Avrupa, Amerika veya farklı saat dilimlerindeki danışanlar için Türkiye saatiyle çakışmayan uygun akşam veya gündüz dilimleri ön görüşmede birlikte belirlenir.',
        },
        {
          question: 'Telefonla mı bilgisayarla mı katılmak daha uygundur?',
          answer:
            'İkisi de uygundur. Cihazı sabit bir yere yerleştirmeniz, kulaklık kullanmanız ve kesintisiz internet bağlantısı sağlamanız yeterlidir.',
        },
      ]}
      relatedLinks={[
        {
          href: '/ankara-psikolog',
          label: 'Ankara Psikolog',
          desc: "Ankara'da yüz yüze ve online yetişkin bireysel görüşme seçenekleri.",
        },
        {
          href: '/cankaya-psikolog',
          label: 'Çankaya Psikolog',
          desc: "Çankaya'da bulunan ofisimizde yüz yüze seans düzeni.",
        },
        {
          href: '/varoluscu-psikanalitik-yaklasim',
          label: 'Varoluşçu ve Psikanalitik Yaklaşım',
          desc: 'Görüşmelerin dayandığı kuramsal çerçeve ve dinleme biçimi.',
        },
        {
          href: '/sss/online-psikolog-gorusmesi-nasil-yapilir',
          label: 'Online Görüşme Rehberi (SSS)',
          desc: 'Online seans hazırlığı ve sık sorulan teknik detaylar.',
        },
      ]}
    />
  );
}
