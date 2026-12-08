import { Metadata } from 'next';
import SeoLandingPage from '@/components/SeoLandingPage';
import { SITE_URL } from '@/lib/seoSchema';

const PAGE_URL = `${SITE_URL}/ankara-psikolog`;

export const metadata: Metadata = {
  title: {
    absolute: 'Ankara Psikolog | Psikolog Furkan Manav — Yüz Yüze ve Online',
  },
  description:
    "Ankara'da yetişkin bireysel psikolojik destek. Psikolog Furkan Manav ile Çankaya'da bulunan ofisimizde yüz yüze ve online görüşme, varoluşçu ve psikanalitik yaklaşım, 15 dakikalık ücretsiz ön görüşme.",
  keywords: [
    'ankara psikolog',
    'psikolog ankara',
    'ankara yetişkin psikolog',
    'ankara yüz yüze psikolog',
    'ankara bireysel terapi',
    'çankaya psikolog',
    'psikolog furkan manav',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Ankara Psikolog | Psikolog Furkan Manav — Yüz Yüze ve Online',
    description:
      "Çankaya'da bulunan ofisimizde yüz yüze ve tüm Ankara ile Türkiye'ye online yetişkin bireysel psikolojik destek.",
    url: PAGE_URL,
    type: 'website',
    locale: 'tr_TR',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Ankara Psikolog Furkan Manav' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ankara Psikolog | Psikolog Furkan Manav — Yüz Yüze ve Online',
    description:
      "Ankara'da yüz yüze ve online yetişkin bireysel psikolojik destek. 15 dakikalık ücretsiz ön görüşme.",
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
};

export default function AnkaraPsikologPage() {
  return (
    <SeoLandingPage
      slug="ankara_psikolog"
      path="/ankara-psikolog"
      eyebrow="Ankara · Yetişkin Bireysel Psikolojik Destek"
      placeLabel="Çankaya, Ankara · Online"
      h1="Ankara Psikolog: Yüz Yüze ve Online Yetişkin Bireysel Görüşme"
      heroLede="Ankara'da kendinizi güvende ve yargılanmadan dinlenmiş hissedeceğiniz bir psikolojik destek süreci arıyorsanız, karar vermeden önce 15 dakikalık ücretsiz ön görüşmede tanışabiliriz."
      whatsappText="Merhaba Furkan Bey, Ankara yüz yüze veya online görüşmeler için 15 dakikalık ücretsiz ön görüşme planlamak istiyorum."
      serviceName="Ankara Yetişkin Bireysel Psikolojik Destek"
      serviceType="Bireysel Psikolojik Destek"
      serviceDescription="Psikolog Furkan Manav ile Ankara Çankaya'da bulunan ofisimizde yüz yüze ve tüm Ankara ilçelerinden katılabilen yetişkinler için online bireysel psikolojik destek."
      areaServed={['Ankara', 'Çankaya', 'Türkiye']}
      breadcrumbs={[
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Ankara Psikolog', path: '/ankara-psikolog' },
      ]}
      sections={[
        {
          heading: "Ankara'da Psikolojik Destek Süreci Nasıl İlerler?",
          paragraphs: [
            "Büyük şehir temposu, iş ve kariyer baskısı, ekonomik belirsizlikler ve tekrarlayan ilişki sorunları yetişkin yaşamında zamanla taşınması güç bir içsel yük oluşturabilir. Ankara'da psikolog arayışında olan pek çok kişi, yalnızca anlık rahatlama sağlayan kalıp tavsiyeler yerine yaşadığı zorlukların kökenini derinlemesine anlamlandırabileceği bir karşılaşma arar.",
            "Psikolog Furkan Manav ile yürütülen yetişkin bireysel görüşmeler, varoluşçu ve psikanalitik kuram temelinde ilerler. Yüz yüze görüşmeler Çankaya'da bulunan ofisimizde gerçekleştirilirken, Ankara'nın farklı ilçelerinden ulaşım nedeniyle düzenli gelmekte zorlanan danışanlar için aynı çerçevede online görüntülü görüşme seçeneği de sunulur.",
          ],
        },
        {
          heading: 'Hangi Durumlarda Başvurabilirsiniz?',
          paragraphs: [
            "Psikolojik destek almak için mutlaka ağır bir kriz dönemine girmeniz gerekmez. Aşağıdaki konulardan biri veya birkaçı yaşam kalitenizi etkilemeye başladıysa birlikte çalışabiliriz:",
          ],
          bullets: [
            {
              title: 'Kaygı, Panik ve Sürekli Tetikte Olma',
              text: 'Belirsizliğe tahammülsüzlük, bedensel gerginlik, gece susmayan düşünceler ve yoğun kaygı atakları.',
            },
            {
              title: 'Depresif Süreçler ve Anlam Kaybı',
              text: 'İsteksizlik, boşluk hissi, eskiden keyif veren alanlardan kopma ve yaşam yönünü sorgulama.',
            },
            {
              title: 'İlişki ve Bağlanma Döngüleri',
              text: 'Tekrarlayan ilişki kırgınlıkları, terk edilme korkusu, sınır koymakta zorlanma ve ayrılık sonrası yas.',
            },
            {
              title: 'Stres, Tükenmişlik ve Psikosomatik Belirtiler',
              text: 'İş-yaşam dengesinin bozulması, kronik yorgunluk ve söze dökülemeyen duyguların bedensel yansımaları.',
            },
            {
              title: 'Travma, Yas ve Benlik Süreçleri',
              text: 'Geçmiş sarsıcı yaşantıların bugüne etkileri, özsaygı zedelenmesi ve kendini daha derinden tanıma ihtiyacı.',
            },
          ],
        },
        {
          heading: '45 Dakikalık Seans Düzeni ve 15 Dakikalık Ön Görüşme',
          paragraphs: [
            "İlk kez psikologla görüşecek kişilerin en çok çekindiği nokta belirsizliktir. Bu nedenle düzenli sürece geçmeden önce 15 dakikalık ücretsiz bir ön görüşme yapılır. Bu kısa tanışmada ihtiyacınızı dinler, yaklaşımımı aktarır ve aklınızdaki soruları yanıtlarım. Hiçbir başlama zorunluluğu bulunmaz.",
            "Sürece devam etmeye karar verildiğinde bireysel görüşmeler standart olarak 45 dakika sürer. Görüşme sıklığı, başvuru nedeninize ve ihtiyacınıza göre genellikle haftada bir veya iki kez olacak şekilde ortaklaşa belirlenir. Tüm görüşmeler tam gizlilik ve mesleki etik ilkelere bağlı kalarak yürütülür.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Ankara'da yüz yüze görüşmeler nerede yapılmaktadır?",
          answer:
            "Yüz yüze yetişkin bireysel görüşmeleri Ankara Çankaya'da bulunan ofisimizde, önceden randevu oluşturularak gerçekleştirilir. Ofis adresi: Kiron Psikolojik Danışmanlık Merkezi, Çukurambar, Öğretmenler Cd. Kardelen Apartmanı D:5/5, 06530 Çankaya/Ankara.",
        },
        {
          question: "Ankara'nın diğer ilçelerinden online görüşmeye katılabilir miyim?",
          answer:
            "Evet. Çankaya dışındaki ilçelerden ya da yoğun iş temposu nedeniyle ofise gelmekte zorlanan danışanlar için aynı 45 dakikalık çerçeve ve gizlilikle görüntülü online görüşmeler yürütülür.",
        },
        {
          question: 'Seans süresi ve sıklığı nasıl planlanır?',
          answer:
            'Her bireysel görüşme 45 dakika sürer. Sürecin sağlıklı ilerlemesi için görüşmeler genellikle haftada bir kez, ihtiyaca göre haftada iki kez olarak birlikte planlanır.',
        },
        {
          question: '15 dakikalık ücretsiz ön görüşmede ne konuşulur?',
          answer:
            'Ön görüşmede sizi desteğe yönelten temel konuyu kısaca dinler, çalışma yaklaşımım ve seans düzeni hakkındaki sorularınızı yanıtlarım. Görüşme sonunda sürece başlayıp başlamamaya rahatça karar verebilirsiniz.',
        },
      ]}
      relatedLinks={[
        {
          href: '/cankaya-psikolog',
          label: 'Çankaya Psikolog',
          desc: "Çankaya'da bulunan ofisimizde yüz yüze bireysel görüşme detayları.",
        },
        {
          href: '/online-psikolog',
          label: 'Online Psikolog',
          desc: 'Türkiye ve yurt dışından konum bağımsız görüntülü görüşme süreci.',
        },
        {
          href: '/varoluscu-psikanalitik-yaklasim',
          label: 'Varoluşçu ve Psikanalitik Yaklaşım',
          desc: 'Kuramsal çerçeve, bilinçdışı örüntüler ve terapi odasının doğası.',
        },
        {
          href: '/kaygi-ve-iliski-destegi-ankara',
          label: 'Ankara Kaygı ve İlişki Desteği',
          desc: 'Kaygı, stres ve bağlanma döngülerinde bireysel psikolojik çalışma.',
        },
      ]}
    />
  );
}
