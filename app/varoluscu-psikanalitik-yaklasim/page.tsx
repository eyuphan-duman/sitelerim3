import { Metadata } from 'next';
import SeoLandingPage from '@/components/SeoLandingPage';
import { SITE_URL } from '@/lib/seoSchema';

const PAGE_URL = `${SITE_URL}/varoluscu-psikanalitik-yaklasim`;

export const metadata: Metadata = {
  title: {
    absolute: 'Varoluşçu ve Psikanalitik Yaklaşım | Psikolog Furkan Manav Ankara',
  },
  description:
    "Varoluşçu psikoterapi ve psikanalitik yaklaşım nasıl çalışır? Psikolog Furkan Manav ile Ankara Çankaya'da bulunan ofisimizde yüz yüze ve online derinlikli yetişkin bireysel görüşmeler.",
  keywords: [
    'varoluşçu psikoterapi',
    'psikanalitik psikoterapi',
    'varoluşçu psikanalitik yaklaşım',
    'ankara psikanalitik psikolog',
    'ankara varoluşçu psikolog',
    'bilinçdışı örüntüler terapi',
    'psikolog furkan manav',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Varoluşçu ve Psikanalitik Yaklaşım | Psikolog Furkan Manav Ankara',
    description:
      'Hazır reçeteler yerine bilinçdışı örüntüleri, tekrarları ve yaşamın özgün anlamını anlamlandırmaya dayanan derinlikli psikoterapi yaklaşımı.',
    url: PAGE_URL,
    type: 'website',
    locale: 'tr_TR',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Varoluşçu ve Psikanalitik Yaklaşım - Psikolog Furkan Manav' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Varoluşçu ve Psikanalitik Yaklaşım | Psikolog Furkan Manav Ankara',
    description:
      'Varoluşçu ve psikanalitik yaklaşımla yetişkin bireysel psikolojik destek. Çankaya, Ankara ve Online.',
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
};

export default function VaroluscuPsikanalitikPage() {
  return (
    <SeoLandingPage
      slug="varoluscu_psikanalitik"
      path="/varoluscu-psikanalitik-yaklasim"
      eyebrow="Kuramsal Çerçeve · Terapi Ekolleri"
      placeLabel="Varoluşçu · Psikanalitik"
      h1="Varoluşçu ve Psikanalitik Yaklaşım: Semptomun Ötesini Dinlemek"
      heroLede="Yaşadığınız kaygı, boşluk hissi ya da tekrarlayan ilişki döngüleri yalnızca susturulacak birer şikâyet değil; henüz söze dökülmemiş bir hikâyenin işaretleridir. Bu süreci birlikte anlamlandırabiliriz."
      whatsappText="Merhaba Furkan Bey, varoluşçu ve psikanalitik yaklaşım üzerine 15 dakikalık ücretsiz ön görüşme planlamak istiyorum."
      serviceName="Varoluşçu ve Psikanalitik Yaklaşımlı Bireysel Görüşme"
      serviceType="Varoluşçu ve Psikanalitik Psikoterapi"
      serviceDescription="Psikolog Furkan Manav ile varoluşçu psikoterapi ve psikanalitik kuram temelinde, Çankaya'da bulunan ofisimizde yüz yüze ve online yetişkin bireysel görüşmeler."
      areaServed={['Çankaya', 'Ankara', 'Türkiye']}
      breadcrumbs={[
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Hakkımda', path: '/ben-kimim' },
        { name: 'Varoluşçu ve Psikanalitik Yaklaşım', path: '/varoluscu-psikanalitik-yaklasim' },
      ]}
      sections={[
        {
          heading: 'Neden Varoluşçu ve Psikanalitik Bakış?',
          paragraphs: [
            "Psikolojik zorlanmalar çoğu zaman yüzeyde bir belirti olarak görünür: geçmeyen bir kaygı, uyku bozulması, aynı tür ilişkilerde tekrar incinmek ya da her şeye rağmen süren bir boşluk duygusu. Yüzeydeki belirtiyi yalnızca geçici yöntemlerle bastırmaya çalışmak, çoğu zaman kısa süre sonra başka bir biçimde geri dönmesine yol açar.",
            "Varoluşçu ve psikanalitik yaklaşım, insanı yalnızca düzeltilecek bir mekanizma olarak değil; geçmişi, bilinçdışı dinamikleri, seçimleri ve anlam arayışı olan bir özne olarak ele alır. Geçmiş değiştirilemez belki ama geçmişle kurulan ilişki ve bugün alınan konum değişebilir.",
          ],
        },
        {
          heading: 'Bu Yaklaşımda Seans Odasında Neler Çalışılır?',
          paragraphs: [
            "Görüşmelerde psikolog, size tepeden hazır tavsiyeler veya hayat reçeteleri dağıtan bir otorite değildir; kendi iç dünyanızı, savunmalarınızı ve gerçek arzunuzu duyabilmenize alan açan etkin bir dinleyicidir:",
          ],
          bullets: [
            {
              title: 'Tekrarlayan Yaşam ve İlişki Örüntüleri',
              text: 'Kişinin farkında olmadan kendini benzer döngülerin içinde bulmasına yol açan bilinçdışı kalıpların çözümlenmesi.',
            },
            {
              title: 'Varoluşsal Meseleler: Anlam, Özgürlük ve Sorumluluk',
              text: 'Hayat dönemeçlerinde ortaya çıkan boşluk hissi, karar kaygısı, yalnızlık ve otantik bir yaşam kurma mücadelesi.',
            },
            {
              title: 'Serbest Çağrışım, Rüyalar ve Aktarım',
              text: 'Sansürsüzce dile gelen düşüncelerin, rüya imgelerinin ve terapi odasında canlanan ilişki kalıplarının birlikte anlaşılması.',
            },
            {
              title: 'Bedensel ve Duygusal Sinyaller',
              text: 'Söze dökülemediği için bedende sıkışma, yorgunluk veya duygusal donukluk olarak ortaya çıkan çatışmaların dillendirilmesi.',
            },
          ],
        },
        {
          heading: '45 Dakikalık Çerçeve ve Süreklilik',
          paragraphs: [
            "Derinlikli bir çalışmanın güvenle ilerleyebilmesi için net ve öngörülebilir bir çerçeve esastır. Görüşmeler Çankaya'da bulunan ofisimizde yüz yüze ya da online olarak 45 dakikalık seanslar halinde, genellikle haftada bir veya iki kez yürütülür.",
            "Bu yaklaşımın size uygun olup olmadığını hissetmek için başlamadan önce 15 dakikalık ücretsiz ön görüşme yapabilir, aklınızdaki tüm soruları açıkça sorabilirsiniz.",
          ],
        },
      ]}
      faqs={[
        {
          question: 'Psikanalitik ve varoluşçu yaklaşımda psikolog hiç konuşmaz mı?',
          answer:
            'Hayır, bu yaygın bir yanılgıdır. Psikolog hazır öğütler vermez; ancak aktif bir dinleme, yerinde sorular, bağlantılar ve yorumlarla danışanın kendi içgörüsünü derinleştirmesine eşlik eder.',
        },
        {
          question: 'Bu yaklaşım hangi konular için uygundur?',
          answer:
            'Kaygı, depresif duygudurum, anlam kaybı, tekrarlayan ilişki ve bağlanma sorunları, sınır koyma güçlüğü, yas, travma izleri, psikosomatik belirtiler ve kendini derinden tanıma isteği için oldukça uygundur.',
        },
        {
          question: 'Süreç ne kadar devam eder ve bağımlılık yapar mı?',
          answer:
            'Süre her bireyin ihtiyacına göre değişir. Etik bir psikoterapi sürecinin amacı bağımlılık yaratmak değil, danışanın kendi içsel kaynaklarını güçlendirerek özerkleşmesini sağlamaktır.',
        },
        {
          question: 'Önceden psikoterapi kuramı bilmem gerekir mi?',
          answer:
            'Kesinlikle gerekmez. Seansa gelirken yalnızca o gün zihninizden ve kalbinizden geçenleri kendi doğal dilinizle paylaşmanız yeterlidir.',
        },
      ]}
      relatedLinks={[
        {
          href: '/ben-kimim',
          label: 'Hakkımda — Psikolog Furkan Manav',
          desc: 'Biyografi, terapötik perspektif ve mesleki ilkeler.',
        },
        {
          href: '/sss/varoluscu-psikoterapi-nedir',
          label: 'Varoluşçu Psikoterapi Nedir?',
          desc: 'Varoluşun dört temel meselesi ve tercih edildiği durumlar.',
        },
        {
          href: '/sss/psikanalitik-psikoterapi-nasil-uygulanir',
          label: 'Psikanalitik Psikoterapi Nasıl Uygulanır?',
          desc: 'Serbest çağrışım, rüyalar ve aktarım kavramları.',
        },
        {
          href: '/kaygi-ve-iliski-destegi-ankara',
          label: 'Ankara Kaygı ve İlişki Desteği',
          desc: 'Kaygı, stres ve bağlanma döngüleri üzerine bireysel görüşme.',
        },
      ]}
    />
  );
}
