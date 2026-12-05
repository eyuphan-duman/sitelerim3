import { Metadata } from 'next';
import SeoLandingPage from '@/components/SeoLandingPage';
import { SITE_URL } from '@/lib/seoSchema';

const PAGE_URL = `${SITE_URL}/kaygi-ve-iliski-destegi-ankara`;

export const metadata: Metadata = {
  title: {
    absolute: 'Ankara Kaygı, Stres ve İlişki Desteği | Psikolog Furkan Manav',
  },
  description:
    "Ankara'da kaygı, panik hali, stres, tükenmişlik ve ilişki-bağlanma sorunları için yetişkin bireysel psikolojik destek. Çankaya'da bulunan ofisimizde yüz yüze ve online görüşme, 15 dk ön görüşme.",
  keywords: [
    'ankara kaygı psikolog',
    'ankara anksiyete desteği',
    'ankara ilişki sorunları psikolog',
    'bağlanma sorunları psikolog ankara',
    'stres ve tükenmişlik desteği',
    'çankaya psikolog',
    'psikolog furkan manav',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Ankara Kaygı, Stres ve İlişki Desteği | Psikolog Furkan Manav',
    description:
      "Kaygı, panik hali, stres ve tekrarlayan ilişki döngüleri için Çankaya'da bulunan ofisimizde yüz yüze ve online yetişkin bireysel görüşmeler.",
    url: PAGE_URL,
    type: 'website',
    locale: 'tr_TR',
    images: [{ url: `${SITE_URL}/pskfurkanmanav.jpeg`, width: 1200, height: 630, alt: 'Ankara Kaygı, Stres ve İlişki Desteği - Psikolog Furkan Manav' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ankara Kaygı, Stres ve İlişki Desteği | Psikolog Furkan Manav',
    description:
      'Ankara Çankaya yüz yüze ve online kaygı, stres ve ilişki desteği. 15 dakikalık ücretsiz ön görüşme.',
    images: [`${SITE_URL}/pskfurkanmanav.jpeg`],
  },
};

export default function KaygiVeIliskiDestegiPage() {
  return (
    <SeoLandingPage
      slug="kaygi_iliski_ankara"
      path="/kaygi-ve-iliski-destegi-ankara"
      eyebrow="Ankara · Kaygı, Stres ve İlişki Süreçleri"
      placeLabel="Çankaya Ofisimiz · Online"
      h1="Ankara Kaygı, Stres ve İlişki Desteği: Bireysel Psikolojik Görüşme"
      heroLede="Zihninizin durmadığı, sürekli tetikte hissettiğiniz ya da ilişkilerinizde hep benzer kırgınlıkların içine düştüğünüz dönemleri tek başınıza taşımak zorunda değilsiniz."
      whatsappText="Merhaba Furkan Bey, kaygı, stres veya ilişki süreçleri üzerine 15 dakikalık ücretsiz ön görüşme planlamak istiyorum."
      serviceName="Ankara Kaygı, Stres ve İlişki Desteği"
      serviceType="Kaygı ve İlişki Odaklı Bireysel Psikolojik Destek"
      serviceDescription="Psikolog Furkan Manav ile Ankara Çankaya'da bulunan ofisimizde yüz yüze ve online kaygı, panik hali, stres, tükenmişlik ve bağlanma sorunları üzerine 45 dakikalık yetişkin bireysel görüşmeler."
      areaServed={['Ankara', 'Çankaya', 'Türkiye']}
      breadcrumbs={[
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Ankara Psikolog', path: '/ankara-psikolog' },
        { name: 'Kaygı ve İlişki Desteği', path: '/kaygi-ve-iliski-destegi-ankara' },
      ]}
      sections={[
        {
          heading: 'Kaygı, Stres ve İlişki Döngüleri Birbirini Nasıl Besler?',
          paragraphs: [
            "Günlük yaşamda pek çok kişi kaygıyı yalnızca iş stresiyle, ilişki sorunlarını ise yalnızca yanlış insanlarla karşılaşmakla açıklar. Oysa klinik pratikte kaygı ve ilişki dinamikleri çoğu zaman aynı içsel zeminden beslenir: onay kaybetme endişesi, sınır koyamama, terk edilme korkusu ve duyguları bastırma alışkanlığı.",
            "Sürekli başkalarının beklentilerini karşılamaya çalışan, “hayır” dediğinde ağır suçluluk duyan ya da yakınlık kurduğunda incinmekten korkan bir kişi, hem ilişkilerinde yorulur hem de bedeninde ve zihninde yüksek bir kaygı yükü biriktirir.",
          ],
        },
        {
          heading: 'Bireysel Görüşmelerde Ele Alınan Başlıca Temalar',
          paragraphs: [
            "Çankaya'da bulunan ofisimizde yüz yüze veya online olarak yürüttüğümüz 45 dakikalık yetişkin bireysel görüşmelerde aşağıdaki alanlarda derinlikli biçimde çalışılır:",
          ],
          bullets: [
            {
              title: 'Yaygın Kaygı ve Panik Hali',
              text: 'Sürekli kötü bir şey olacak hissi, kalp çarpıntısı, belirsizlik tahammülsüzlüğü ve gece susmayan düşünce döngüleri.',
            },
            {
              title: 'Tekrarlayan İlişki ve Bağlanma Örüntüleri',
              text: 'Kaygılı veya kaçıngan bağlanma tepkileri, yakınlık korkusu, kıskançlık, güven zedelenmesi ve ayrılık sonrası toparlanma.',
            },
            {
              title: 'Sınır Koyma ve Onay Bağımlılığı',
              text: 'Aile içinde, iş yerinde veya romantik ilişkilerde kendi ihtiyaçlarını suçluluk duymadan dile getirebilme.',
            },
            {
              title: 'Stres, Tükenmişlik ve Bedensel Gerilim',
              text: 'Aşırı sorumluluk yüklenme, mükemmeliyetçilik baskısı, kronik yorgunluk ve psikosomatik ağrılar.',
            },
          ],
        },
        {
          heading: 'Kısa Vadeli Rahatlamadan Kalıcı Dönüşüme',
          paragraphs: [
            "Görüşme sürecinde yalnızca belirtiyi geçici olarak bastırmak yerine, kaygının ve ilişki tekrarlarının arkasındaki temel dinamikleri fark etmeyi hedefleriz. Danışan kendi tepkilerini, tetikleyicilerini ve savunma mekanizmalarını gördükçe hem kaygı karşısında daha sakin durabilir hem de ilişkilerinde daha eşit, net ve sahici bağlar kurabilir.",
            "Sürece başlamadan önce 15 dakikalık ücretsiz ön görüşme ile ihtiyacınızı kısaca konuşabilir, Çankaya'da bulunan ofisimizde yüz yüze ya da online görüşme takvimini birlikte oluşturabiliriz.",
          ],
        },
      ]}
      faqs={[
        {
          question: 'İlişki sorunları için partnerim olmadan bireysel görüşmeye gelebilir miyim?',
          answer:
            'Evet. İlişkilerde yaşadığımız tekrarlayan kalıpların, sınır güçlüklerinin ve bağlanma kaygılarının büyük bölümü bireysel görüşmelerde çok etkili biçimde çalışılabilir.',
        },
        {
          question: 'Kaygı ve panik hali için ilk görüşmede ne konuşulur?',
          answer:
            'Sizi en çok zorlayan kaygı belirtilerini, bu durumun hayatınızı nasıl etkilediğini ve beklentilerinizi yargısız bir ortamda konuşur; 45 dakikalık görüşme düzenini birlikte netleştiririz.',
        },
        {
          question: 'Yoğun stres ve tükenmişlik yaşarken online görüşme uygun mudur?',
          answer:
            'Evet. İş temposu veya yorgunluk nedeniyle ofise gelmekte zorlandığınız dönemlerde aynı 45 dakikalık çerçeveyle online görüşme yapılabilir.',
        },
        {
          question: 'Ön görüşme için nasıl randevu alabilirim?',
          answer:
            'WhatsApp üzerinden yazarak veya +90 507 875 15 03 numarasını arayarak 15 dakikalık ücretsiz ön görüşme için uygun gün ve saat planlayabilirsiniz.',
        },
      ]}
      relatedLinks={[
        {
          href: '/sss/kaygi-anksiyete-bozuklugu-belirtileri',
          label: 'Kaygı Bozukluğu Belirtileri Nelerdir?',
          desc: 'Zihinsel, bedensel ve davranışsal kaygı belirtileri üzerine detaylı rehber.',
        },
        {
          href: '/sss/panik-atak-aninda-ne-yapilmali',
          label: 'Panik Atak Anında Ne Yapılmalı?',
          desc: 'Kriz anında uygulanabilecek 6 temel sakinleşme adımı.',
        },
        {
          href: '/sss/terk-edilme-korkusu-nasil-yenilir',
          label: 'Terk Edilme Korkusu Nasıl Yenilir?',
          desc: 'Bağlanma örüntüleri ve ilişkide güvenli duruş rehberi.',
        },
        {
          href: '/cankaya-psikolog',
          label: 'Çankaya Psikolog',
          desc: "Çankaya'da bulunan ofisimizde yüz yüze bireysel görüşme detayları.",
        },
      ]}
    />
  );
}
