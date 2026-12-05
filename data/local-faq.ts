import { SEO_EXTRA_FAQS } from './local-faq-seo';

export interface FaqItem {
  id: string;
  title: string;
  category: string;
  date: string;
  createdAt: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  keywords?: string[];
}

export const LOCAL_FAQ: FaqItem[] = [
  {
    id: "varoluscu-psikoterapi-nedir",
    title: "Varoluşçu Psikoterapi Nedir ve Hangi Sorunlarda Tercih Edilir?",
    category: "Terapi Ekolleri",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:00:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    excerpt: "Varoluşçu psikoterapi; hayatın kaçınılmaz gerçekleri, anlam arayışı, ölüm kaygısı ve seçimlerin sorumluluğu üzerine odaklanan felsefi derinlikli bir yaklaşımdır.",
    content: `<p>Varoluşçu psikoterapi, insanı sadece biyolojik ya da davranışsal bir mekanizma olarak değil; hayatına anlam katmak, seçimler yapmak ve bu seçimlerin sorumluluğunu taşımak zorunda olan bir 'özne' olarak ele alan felsefi ve derinlikli bir psikoterapi ekolüdür.</p>

<h2>Varoluşun Dört Temel Meselesi</h2>
<p>Irvin Yalom, Rollo May ve Viktor Frankl gibi kuramcıların geliştirdiği varoluşçu çerçeve, insanın ruhsal sancılarının çoğunlukla şu dört temel gerçeklikle yüzleşme mücadelesinden doğduğunu kabul eder:</p>
<ul>
  <li><strong>Ölüm ve Sonluluk:</strong> Hayatın sınırlı olduğu gerçeği ve bu sonluluğun uyandırdığı temel kaygı. Ölümü yok saymak yerine hayatın kıymetini hatırlatan bir sınır olarak entegre etmek.</li>
  <li><strong>Özgürlük ve Sorumluluk:</strong> İnsanın kendi kararlarının tek mimarı olması. Başkalarını ya da kaderi suçlamayı bırakıp kendi hayatının faili haline gelme cesareti.</li>
  <li><strong>Varoluşsal Yalıtım (Yalnızlık):</strong> Ne kadar kalabalıklar içinde olsak da bu dünyayı kendi bilincimizle deneyimlediğimiz gerçeğiyle barışmak.</li>
  <li><strong>Anlamsızlık:</strong> Evrenin bize hazır bir senaryo sunmadığı gerçeği karşısında, kendi öznel değerlerimizi ve hayat amacımızı sıfırdan inşa etmek.</li>
</ul>

<h2>Hangi Durumlarda Tercih Edilir?</h2>
<p>Kariyer geçişleri, boşanma, emeklilik, kayıp gibi hayat dönemeçlerinde; genel bir tatminsizlik, boşluk hissi ve 'Hayatımın anlamı ne?' sorusunun zihni meşgul ettiği süreçlerde varoluşçu psikoterapi kişiye sahici bir rehberlik sunar.</p>`
  },
  {
    id: "psikanalitik-psikoterapi-nasil-uygulanir",
    title: "Psikanaliz ve Psikanalitik Psikoterapi Nedir, Nasıl Uygulanır?",
    category: "Terapi Ekolleri",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:05:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=800&auto=format&fit=crop",
    excerpt: "Psikanalitik psikoterapi, şimdiki zamandaki kilitlenmelerin kökeninde yatan bilinçdışı çatışmaları, çocukluk ilişkilerini ve tekrarları anlamlandırmayı hedefler.",
    content: `<p>Psikanalitik psikoterapi; bireyin bugün yaşadığı kaygı, depresyon, öfke ya da ilişki kilitlenmelerinin kökeninde 'bilinçdışı dinamiklerin' ve erken çocukluk yaşantılarının yattığını savunan köklü bir derinlik psikolojisi yöntemidir.</p>

<h2>Semptomun Ardındaki Gizli Anlam</h2>
<p>Sigmund Freud ve Jacques Lacan'ın teorileştirdiği psikanalitik bakış açısına göre, insan ruhu çözemediği çatışmaları bastırır. Ancak bastırılan hiçbir duygu kaybolmaz; panik atak, takıntı, boşluk hissi ya da psychosomatik ağrılar biçiminde 'semptom' olarak geri döner. Terapi bu semptomu bir düşman gibi susturmak yerine, onun ne anlatmak istediğini dinleme sanatıdır.</p>

<h2>Seansın Temel Araçları</h2>
<ul>
  <li><strong>Serbest Çağrışım:</strong> Danışanın aklına gelen düşünceleri, ne kadar önemsiz ya da saçma görünürse görünsün, sansürsüzce ifade etmesi.</li>
  <li><strong>Rüya Çözümlemeleri:</strong> Bilinçdışının sembolik dili olan rüyaların danışanın öznel çağrışımlarıyla birlikte incelenmesi.</li>
  <li><strong>Aktarım (Transference):</strong> Danışanın geçmişteki ebeveyn ilişkilerinden getirdiği kalıpları terapistle olan ilişkisinde sahnelemesi ve bunun güvenli bir odada fark edilip onarılması.</li>
</ul>

<p>Bu yaklaşım hızlı bir tavsiye vermek yerine, kişinin kendi bilinçdışı zincirlerini kırmasını ve gerçek arzusunu keşfetmesini sağlar.</p>`
  },
  {
    id: "mukemmeliyetcilik-ve-yetersizlik-hissi",
    title: "Mükemmeliyetçilik ve Yetersizlik Hissi Terapiyle Nasıl Aşılır?",
    category: "Bireysel Gelişim",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:10:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=800&auto=format&fit=crop",
    excerpt: "Mükemmeliyetçilik başarı arzusu değil, sevilmeme ve eleştirilme korkusudur. Terapide katı süperego ve yetersizlik inancı nasıl dönüştürülür?",
    content: `<p>Toplumda çoğu zaman övgüyle karşılanan mükemmeliyetçilik, klinik gerçeklikte kişinin sırtında taşıdığı en ağır duygusal prangalardan biridir. Çoğu mükemmeliyetçi insan, başarıya ulaşsa dahi tatmin olamaz ve derin bir 'yetersizlik' hissiyle kıvranır.</p>

<h2>Zihindeki Acımasız Eleştirmen (Katı Süperego)</h2>
<p>Mükemmeliyetçilik, hata yapmayı varoluşsal bir felaket olarak algılar. 'Eğer kusursuz olmazsam sevilmem, onaylanmam ve terk edilirim' inancı, çocukluk döneminde sevginin başarı koşuluna bağlandığı aile dinamiklerinden filizlenir.</p>

<h2>Erteleme (Procrastination) ile Gizli Bağ</h2>
<p>Pek çok mükemmeliyetçi birey, işlerini son ana kadar ertelemekten şikayet eder. Bu tembellik değil; 'Mükemmel yapamayacaksam hiç başlamayayım' korkusunun doğurduğu bir savunma felcidir.</p>

<h2>Terapötik Yaklaşım</h2>
<ul>
  <li>Öz-değeri başarı ve hatasızlık kriterlerinden bağımsız kılmak.</li>
  <li>D. W. Winnicott'ın geliştirdiği 'Yeterince İyi' (Good Enough) felsefesini içselleştirmek.</li>
  <li>Kendine karşı acımasız iç sesi, şefkatli ve gerçekçi bir yetişkin sesine dönüştürmek.</li>
</ul>`
  },
  {
    id: "sinir-koyma-ve-hayir-diyememek",
    title: "Sınır Koyma Güçlüğü ve 'Hayır' Diyememek Neden Kaynaklanır?",
    category: "İlişkiler",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:15:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop",
    excerpt: "Başkalarını memnun etmek için sürekli 'evet' demek, içsel bir öfke ve tükenmişlik yaratır. Suçluluk hissetmeden sınır çizmek nasıl öğrenilir?",
    content: `<p>Hayatında herkesin yardımına koşan, kimseyi kırmamak için kendi dinlenmesinden, zamanından ve parasından feragat eden insanların ortak sorunu 'hayır' diyememektir. Ancak sınır koyamayan insan, zamanla çevresine karşı gizli bir öfke biriktirir.</p>

<h2>Neden Hayır Diyemiyoruz?</h2>
<p>Kişi, 'Hayır dersem bencil görünürüm', 'Beni sevmezler', 'Beni dışlarlar' gibi erken dönem koşullanmalarına sahiptir. Kendi sınırlarını çizmek, bilinçdışında bir 'terk edilme tehlikesi' gibi algılanır.</p>

<h2>Sınır Çizmek Duvar Örmek Değildir</h2>
<p>Sınır koymak ilişkileri koparmaz; aksine ilişkileri istismardan ve yozlaşmaktan korur. Sağlıklı bir 'hayır', kişinin kendi ruhsal bütünlüğüne söylediği sahici bir 'evet'tir.</p>

<h2>Terapide Nasıl Çalışılır?</h2>
<ul>
  <li>'Hayır' dendiğinde ortaya çıkan yoğun suçluluk duygusuna tahammül etme kapasitesini geliştirmek.</li>
  <li>Karşı tarafın tepkilerinin sorumluluğunu almaktan vazgeçmek.</li>
  <li>İlişkilerde onaylanma ihtiyacının yerine eşit ve dengeli bir ilişki dinamiği koymak.</li>
</ul>`
  },
  {
    id: "narsistik-kisilik-ve-toksik-iliskiler",
    title: "Narsistik Kişilik Örüntüleri ve Toksik İlişki Döngüleri Nasıl Fark Edilir?",
    category: "İlişkiler",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:20:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=800&auto=format&fit=crop",
    excerpt: "Gaslighting, aşırı övgüyle başlayıp değersizleştirmeyle süren toksik döngüler ve narsistik manipülasyonla baş etme yolları.",
    content: `<p>Narsistik örüntülere sahip biriyle ilişki içinde olmak, kişinin zaman içinde kendi aklından, hafızasından ve değerinden şüphe duymasına yol açan derin bir duygusal erozyondur.</p>

<h2>Toksik İlişkinin Üç Temel Evresi</h2>
<ul>
  <li><strong>İdealizasyon (Love Bombing):</strong> İlişkinin başında aşırı hediyeler, iltifatlar ve 'Ruh ikizimi buldum' yanılsamasıyla sınırların hızlıca eritilmesi.</li>
  <li><strong>Değersizleştirme (Devaluation):</strong> Zaman geçtikçe başlayan iğneleyici eleştiriler, kıyaslamalar, küçümsemeler ve duygusal geri çekilmeler.</li>
  <li><strong>Terk Etme ve Yeniden Çekme (Hoovering):</strong> Partner tam ilişkiden kopmaya karar verdiğinde tekrar aynı büyüleyici başlangıç taktiklerine dönülmesi.</li>
</ul>

<h2>Gaslighting: Gerçekliğin Çalınması</h2>
<p>'Ben öyle demedim', 'Sen fazla alıngansın', 'Her şeyi kafanda kuruyorsun' cümleleriyle karşı tarafın gerçeklik algısı manipüle edilir. Terapi süreci, danışanın kendi algılarına ve öz-saygısına yeniden güven duymasını ve bu döngüyü kırmasını sağlar.</p>`
  },
  {
    id: "okb-ve-istenmeyen-dusunceler",
    title: "Obsesif Kompulsif Bozukluk (OKB) ve İstenmeyen Düşüncelerle Başa Çıkma",
    category: "Kaygı ve Stres",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:25:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?q=80&w=800&auto=format&fit=crop",
    excerpt: "OKB'de akla gelen istenmeyen düşünceler neden korkutur? Düşünce-eylem kaynaşması ve ritüelleri durdurmanın psikolojik dinamikleri.",
    content: `<p>Obsesif Kompulsif Bozukluk (OKB), kişinin iradesi hilafına zihnine hücum eden rahatsız edici düşünceler (obsesyonlar) ve bu düşüncelerin yol açtığı kaygıyı yatıştırmak için sergilenen zihinsel veya davranışsal eylemler (kompulsiyonlar) tablosudur.</p>

<h2>Düşünce ile Eylem Bir Değildir</h2>
<p>OKB yaşayan kişilerin en büyük tuzağı 'Düşünce-Eylem Kaynaşması'dır (Thought-Action Fusion). Kişi 'Aklıma sevdiklerime zarar verme ya da ahlaksızca bir düşünce geliyorsa ben kötü biriyim' inancına kapılır. Oysa insan beyni günde binlerce rastgele ve tuhaf düşünce üretir; bu düşünceler bizim karakterimizi veya niyetimizi göstermez.</p>

<h2>Terapide Nasıl Çözülür?</h2>
<ul>
  <li>Ritüelleri (tekrar tekrar kontrol etme, temizleme, sayma) kademeli olarak durdurup belirsizlik kaygısına tahammül geliştirmek.</li>
  <li>Düşünceleri kovmaya çalışmanın onları daha da güçlendirdiğini fark edip zihinsel esneklik kazanmak.</li>
  <li>Obsesyonların ardındaki bilinçdışı suçluluk ve kontrol ihtiyacını çözümlemek.</li>
</ul>`
  },
  {
    id: "kronik-yalnizlik-ve-guvensizlik",
    title: "Kronik Yalnızlık ve İnsanlara Güvenememe Hissi Nasıl İyileşir?",
    category: "İlişkiler",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:30:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
    excerpt: "Kalabalıklar içinde bile yalnız hissetmek, bağlanma korkusu ve geçmiş hayal kırıklıklarının yarattığı savunma duvarlarını aşma yolları.",
    content: `<p>Kronik yalnızlık, etrafta hiç kimsenin olmaması demek değildir. Pek çok insan ailesi, arkadaşları ve iş çevresi olduğu halde derin bir 'görülmeme ve anlaşılamama' boşluğu hisseder.</p>

<h2>Savunma Kalesi Olarak Yalnızlık</h2>
<p>Geçmişte duygusal ihmale uğramış, aldatılmış ya da en çok güvendiği insanlar tarafından yarı yolda bırakılmış bir birey için insanlara yaklaşmak tehlikeli bir risk haline gelir. Kişi incinmemek adına etrafına görünmez cam duvarlar örer. Ancak bu duvarlar kişiyi tehlikeden korurken sevgiden ve canlılıktan da mahrum bırakır.</p>

<h2>Terapötik Karşılaşma</h2>
<p>Terapi odası, danışanın bir başkasıyla ilk defa maskesiz, savunmasız ve yargılanma kaygısı taşımadan temas kurduğu güvenli bir alandır. Terapistle kurulan güven bağı, dış dünyada da sahici ve besleyici ilişkiler kurmanın provasını oluşturur.</p>`
  },
  {
    id: "duygusal-yeme-ve-beden-algisi",
    title: "Duygusal Yeme ve Beden Algısı Sorunlarının Psikolojik Kökleri",
    category: "Duygusal Düzenleme",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:35:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop",
    excerpt: "Mide değil ruh acıktığında: Duygusal yeme nöbetleri, bastırılmış öfke ve bedenle kurulan çatışmalı ilişkinin psikolojik kökenleri.",
    content: `<p>Karnımız tok olduğu halde stresli bir günün akşamında kontrolsüzce atıştırmalıklara yöneliyorsak, doyurmaya çalıştığımız şey midemiz değil ruhumuzdaki bir boşluktur.</p>

<h2>Duygusal Açlık ile Fiziksel Açlık Farkı</h2>
<ul>
  <li>Fiziksel açlık yavaş gelişir, her türlü yiyecekle tatmin olur ve doyduğunda durur.</li>
  <li>Duygusal açlık aniden gelir, belirli yiyeceklere (şeker, karbonhidrat, fast food) aşırı odaklanır ve sonrasında yoğun pişmanlık ve suçluluk bırakır.</li>
</ul>

<h2>Yemekle Susturulan Duygular</h2>
<p>Çoğu zaman dile getirilemeyen öfke, yalnızlık, hayal kırıklığı ve değersizlik hisleri yemek aracılığıyla uyuşturulur. Terapide danışanın bedenini bir düşman gibi cezalandırmayı bırakması, yeme krizini tetikleyen birincil duygularını tanıyıp bunları dille ifade etmesi hedeflenir.</p>`
  },
  {
    id: "ruyalar-psikoterapide-nasil-ele-alinir",
    title: "Rüyalar Psikoterapide Nasıl Ele Alınır ve Bilinçdışını Nasıl Aydınlatır?",
    category: "Psikanaliz",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:40:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=800&auto=format&fit=crop",
    excerpt: "Freud'un 'bilinçdışına giden kral yolu' dediği rüyalar terapide nasıl analiz edilir? Semboller, kabuslar ve gizli arzular.",
    content: `<p>Uykuda bilincin sansür mekanizması gevşediğinde, uyanıkken bastırdığımız arzular, korkular ve işlenmemiş travmatik anılar semboller kılığına bürünerek rüyalarımıza girer.</p>

<h2>Görünen İçerik ve Gizil Anlam</h2>
<p>Rüyalar genel geçer rüya tabirleriyle anlaşılamaz. Bir rüyadaki köprü, uçurum ya da kayıp bir anahtar, sadece o rüyayı gören danışanın hayat hikayesinde neyi simgeliyorsa o anlamı taşır.</p>

<h2>Tekrarlayan Kabuslar Ne Söyler?</h2>
<p>Zihnin defalarca aynı temada kabus görmesi, çözülmemiş bir krizin ruhsal aygıt tarafından defalarca işlenmeye çalışıldığını gösterir. Rüyaları seansa getirmek danışanın kendini çok daha derin bir katmanda tanımasını sağlar.</p>`
  },
  {
    id: "ayrilik-ve-bosanma-sonrasi-toparlanma",
    title: "Ayrılık ve Boşanma Sonrası Ruhsal Toparlanma Süreci Nasıl Yönetilir?",
    category: "Travma ve Yas",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:45:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop",
    excerpt: "Ayrılık yalnızca bir partnerin kaybı değil, ortak bir geleceğin ve kimliğin yasıdır. Boşanma sonrası toparlanmanın psikolojik adımları.",
    content: `<p>Uzun süreli bir ilişkinin ya da evliliğin sona ermesi, klinik düzeyde bir yakının vefatı kadar ağır bir yas sürecine neden olabilir. Çünkü birey partneriyle birlikte geleceğe dair hayallerini ve 'biz' kimliğini de geride bırakır.</p>

<h2>Ayrılık Yasının Evreleri</h2>
<ul>
  <li><strong>İnkar ve Şok:</strong> Bitişin gerçek olmadığını, her şeyin eskisi gibi olabileceğini düşünme hali.</li>
  <li><strong>Öfke ve Suçlama:</strong> Partnerin hatalarına veya kişinin kendi eksikliklerine odaklanan yoğun öfke dalgaları.</li>
  <li><strong>Pazarlık ve Çöküntü:</strong> Keşkeler, derin yalnızlık hissi ve yaşamdan zevk alamama evresi.</li>
  <li><strong>Kabullenme ve Yeniden İnşa:</strong> Yaşananların tecrübe olarak içselleştirilmesi ve bireysel kimliğin yeniden kurulması.</li>
</ul>

<p>Terapi, danışanın bu duyguları bastırmadan sağlıklı bir şekilde yaşamasına ve kendi ayakları üzerinde duran bağımsız bir özne olmasına rehberlik eder.</p>`
  },
  {
    id: "somatizasyon-psikosomatik-agrilar",
    title: "Somatizasyon (Psikosomatik Ağrılar): Beden Ruhun Yükünü Nasıl Taşır?",
    category: "Sağlık ve Psikoloji",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:50:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
    excerpt: "Tıbben açıklanamayan mide-bağırsak sorunları, fibromiyalji ve kas gerginlikleri: Beden, dilin söyleyemediği duyguları nasıl konuşur?",
    content: `<p>Hastanelerde sayısız tetkik ve tahlil yapılmasına rağmen herhangi bir organik sebep bulunamayan kronik ağrılar, mide spazmları, baş dönmeleri ve solunum daralmaları çoğu zaman somatizasyondur.</p>

<h2>Bedenin Sessiz Çığlığı</h2>
<p>Dile dökülemeyen, yutulan öfke, ağlanamayan yas ve ifade edilemeyen kaygılar bedensel gerilim olarak kaslarda, sindirim sisteminde veya bağışıklıkta yer edinir. Beden 'Ben bu yüke artık dayanamıyorum' diyerek imdat sinyali verir.</p>

<h2>Terapide İyileşme</h2>
<p>Psikoterapi bedenin acıyla haykırdığı o duyguları güvenli bir ortamda kelimelere dökmeyi sağlar. Danışan ruhundaki düğümleri çözdükçe, bedeni de gevşemeyi ve sağlığına kavuşmayı öğrenir.</p>`
  },
  {
    id: "ozguven-ve-degersizlik-inanci",
    title: "Özgüven Eksikliği ve Değersizlik İnancı Nasıl Dönüştürülür?",
    category: "Bireysel Gelişim",
    date: "2026-10-16",
    createdAt: "2026-10-16T09:55:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop",
    excerpt: "Hakiki özgüven ile dış onay bağımlılığı arasındaki fark nedir? Koşullu sevgi kodlarından kurtulup öz-değeri yeniden inşa etmek.",
    content: `<p>Özgüven eksikliği yaşayan bireyler genellikle başkalarının takdirine muhtaç yaşarlar. En ufak bir eleştiri tüm günlerini mahvedebilirken, aldıkları övgüler bile içlerindeki o derin yetersizlik çukurunu doldurmaya yetmez.</p>

<h2>Sahte Özgüven ve Sahici Özsaygı</h2>
<p>Sahte özgüven, sahip olunan arabaya, unvana ya da dış görünüşe dayanır; bu şartlar sarsıldığında çöker. Hakiki özsaygı ise insanın kendi zayıflıkları, eksiklikleri ve kusurlarıyla birlikte kendini kabul edebilme olgunluğudur.</p>

<h2>Terapide Dönüşüm</h2>
<ul>
  <li>Çocuklukta yerleşen 'Yalnızca uslu/başarılı olursan sevilirsin' koşulunu deşifre etmek.</li>
  <li>Dış onay avcılığını bırakıp kendi iç sesine ve ihtiyaçlarına kulak vermek.</li>
  <li>Hata yaptığında dahi kendi arkasında durabilme gücünü geliştirmek.</li>
</ul>`
  },
  {
    id: "gecmise-takili-kalmak-ve-ruminasyon",
    title: "Geçmişe Takılı Kalmak ve Sürekli Pişmanlık (Ruminasyon) Nasıl Biter?",
    category: "Kaygı ve Stres",
    date: "2026-10-16",
    createdAt: "2026-10-16T10:00:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?q=80&w=800&auto=format&fit=crop",
    excerpt: "Zihinde sürekli 'keşke' döngüleri döndürmek: Ruminasyon neden olur ve geçmişle barışıp şimdiki zamana nasıl dönülür?",
    content: `<p>Geçmişte yaşanan kırıcı bir olayı, yapılan bir tercihi ya da söylenen bir sözü zihinde yüzlerce kez yeniden canlandırıp 'Keşke öyle yapmasaydım' diye acı çekme döngüsüne ruminasyon (zihinsel geviş getirme) denir.</p>

<h2>Zihnin Kontrol İllüzyonu</h2>
<p>İnsan beyni geçmişi tekrar tekrar düşünerek sanki o anı geri getirebileceği ya da sonucunu değiştirebileceği gibi bilinçdışı bir illüzyona kapılır. Ancak bu çaba sadece şimdiki anın enerjisini tüketir ve depresyonu derinleştirir.</p>

<h2>Geçmişle Barışmak</h2>
<p>Terapide danışan, o günkü kararın o günkü bilinç ve duygu durumuyla verildiği gerçeğini kabul eder. Telafisi olmayan kayıpların yası tutulur ve kontrol edebileceğimiz tek alan olan 'bugün ve şimdi'ye odaklanılır.</p>`
  },
  {
    id: "yetiskinlerde-odaklanma-problemleri",
    title: "Yetişkinlerde Odaklanma Problemleri ve Zihinsel Dağınıklık Psikolojik midir?",
    category: "Yaşam ve Kariyer",
    date: "2026-10-16",
    createdAt: "2026-10-16T10:05:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?q=80&w=800&auto=format&fit=crop",
    excerpt: "Beyin sisi, dikkat dağınıklığı ve unutkanlık: Her odaklanma sorunu DEHB midir, yoksa duygusal aşırı yüklenmenin işareti mi?",
    content: `<p>Günlük işleri tamamlarken dikkatin sürekli dağılması, unutkanlık ve 'beyin sisi' şikayetiyle başvuran pek çok yetişkin derhal kendisinde nörolojik bir DEHB olduğunu düşünür. Ancak bu tablonun arkasında çoğunlukla psikolojik etkenler yatar.</p>

<h2>Duygusal Aşırı Yüklenme (Overwhelm)</h2>
<p>Zihin arka planda bastırılmış bir kaygıyı, mutsuz bir evliliği ya da iş yerindeki yoğun baskıyı işlemeye çalışırken, ön plandaki görevlere odaklanacak işlemci kapasitesi kalmaz. Kaygı ve depresyon dikkatin en büyük hırsızlarıdır.</p>

<h2>Çözüm Yolları</h2>
<p>Terapi sürecinde zihni meşgul eden asıl duygusal düğümler çözülür, dijital uyarım detoksu ve sağlıklı zihinsel sınırlar planlanarak odaklanma kapasitesi geri kazanılır.</p>`
  },
  {
    id: "terapi-bagimlilik-yapar-mi",
    title: "Terapi Bağımlılık Yapar mı ve Seanslara Ne Kadar Devam Edilmelidir?",
    category: "Terapi Süreci",
    date: "2026-10-16",
    createdAt: "2026-10-16T10:10:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
    excerpt: "Hayır, etik çerçevede yürütülen psikoterapi bağımlılık yaratmaz; tam tersine danışanın kendi içsel kaynaklarını güçlendirerek özerkleşmesini ve sağlıklı biçimde süreci tamamlamasını hedefler.",
    content: `<p><strong>Hayır, etik ilkelerle yürütülen psikoterapi bağımlılık yapmaz.</strong> Psikoterapiye başlamaktan çekinen kişilerin en sık sorduğu sorulardan biri şudur: “Ya terapistime bağımlı olursam ve seanslar hiç bitmezse?” Oysa psikolojik destek sürecinin temel yönelimi, danışanı bir başkasına bağlı tutmak değil, kendi hayatının özerk faili haline gelmesine eşlik etmektir.</p>

<h2>Terapiste Bağlanmak ile Bağımlılık Arasındaki Fark</h2>
<p>Güvenli bir terapötik ilişki içinde danışanın seans odasından destek alması doğaldır. Ancak sağlıklı bağlanma, bağımlılık anlamına gelmez. Bağımlılıkta kişi kararlarını kendi başına alamaz hale gelirken; sağlıklı bir psikoterapi sürecinde danışan kendi duygularını tanımayı, sınır koymayı ve kendi kararlarının sorumluluğunu üstlenmeyi öğrenir.</p>

<h2>Terapistin İçselleştirilmesi Ne Demektir?</h2>
<p>Sürecin başlarında kişi, zorlandığı meseleleri seans odasına getirerek konuşma ihtiyacı duyabilir. Zaman ilerledikçe terapistin meraklı, yargısız ve derinlemesine dinleyen bakışı danışanın kendi iç dünyasında yer edinir. Böylece danışan, terapi odasının dışında da kendi iç sesini duyabilir ve zorlayıcı dönemlerle tek başına baş edebilir hale gelir.</p>

<h2>Seanslara Ne Kadar Devam Edilir ve Süreç Nasıl Sonlanır?</h2>
<p>Psikoterapinin süresi her bireyin başvuru nedenine, yaşam öyküsüne ve derinleşme ihtiyacına göre değişir. Görüşmeler genellikle haftada bir veya iki kez, 45 dakikalık seanslar halinde planlanır. Danışan kendi içsel dayanıklılığını kazandığını hissettiğinde süreç aniden kesilmez; danışan ve psikolog birlikte değerlendirme yaparak planlı bir sonlandırma (terminasyon) dönemi yürütür.</p>`
  },
  {
    id: "psikologa-ne-zaman-gidilmeli",
    title: "Psikoloğa Ne Zaman Gidilmeli? Destek Almanın 7 Temel İşareti",
    category: "Terapi Süreci",
    date: "2026-12-05",
    createdAt: "2026-12-05T10:00:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
    excerpt: "Psikoloğa gitmek için ağır bir kriz beklemek gerekmez. Tekrarlayan kaygı, uyku ve anlam kaybı, ilişki döngüleri veya içsel sıkışmışlık hissettiğinizde destek alabilirsiniz.",
    content: `<p><strong>Psikoloğa gitmek için hayatın tamamen kilitlenmesini veya ağır bir kriz yaşanmasını beklemek gerekmez.</strong> Birçok kişi “Kendi başıma halledebilirim” düşüncesiyle desteği erteler; oysa ruhsal yükü erken dönemde konuşabilmek hem süreci kolaylaştırır hem de yaşam kalitesini korur.</p>

<h2>Psikolojik Destek Almanın 7 Temel İşareti</h2>
<ul>
  <li><strong>Sürekli Kaygı ve Huzursuzluk:</strong> Belirli bir neden olmasa da zihnin sürekli en kötü senaryolara odaklanması ve gevşeyememe hali.</li>
  <li><strong>Tekrarlayan İlişki Döngüleri:</strong> Farklı insanlarla benzer kırgınlıkları, terk edilme korkularını veya sınır ihlallerini tekrar tekrar yaşamak.</li>
  <li><strong>Anlam Kaybı ve Boşluk Hissi:</strong> Eskiden keyif veren işlerin, ilişkilerin veya hedeflerin artık anlamsız gelmesi.</li>
  <li><strong>Bedensel (Psikosomatik) Sinyaller:</strong> Tıbbi bir neden bulunamayan kronik yorgunluk, mide gerginliği, nefes darlığı veya uyku düzensizliği.</li>
  <li><strong>Karar Vermede Zorlanma ve Erteleme:</strong> Yaşam dönemeçlerinde kilitlenip adım atamamak veya yoğun suçluluk duygusuyla baş edememek.</li>
  <li><strong>Yas ve Kayıp Süreçleri:</strong> Ayrılık, vefat, taşınma veya iş kaybı gibi sarsıcı değişimlerin ardından günlük yaşama dönmekte zorlanmak.</li>
  <li><strong>Kendini Daha Derinden Tanıma İhtiyacı:</strong> Belirgin bir şikâyet olmadan da kendi bilinçdışı örüntülerini ve yaşam yönünü anlamlandırmak istemek.</li>
</ul>

<h2>İlk Adım Nasıl Atılır?</h2>
<p>Nereden başlayacağınızı bilmiyorsanız, sürece karar vermeden önce 15 dakikalık ücretsiz ön görüşme ile kısaca tanışabilir, Çankaya'da bulunan ofisimizde yüz yüze veya online görüşme seçeneklerini birlikte değerlendirebilirsiniz.</p>`
  },
  {
    id: "ilk-psikolog-gorusmesinde-ne-konusulur",
    title: "İlk Psikolog Görüşmesinde Ne Konuşulur, Nasıl Hazırlanılır?",
    category: "Terapi Süreci",
    date: "2026-12-05",
    createdAt: "2026-12-05T10:05:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=800&auto=format&fit=crop",
    excerpt: "İlk psikolog görüşmesinde önceden metin hazırlamanız gerekmez. Sizi görüşmeye getiren güncel zorlanmalar, beklentileriniz ve 45 dakikalık seans çerçevesi yargısız bir ortamda konuşulur.",
    content: `<p><strong>İlk psikolog görüşmesi için önceden hazırlanmanız veya her şeyi sırayla anlatmanız gerekmez.</strong> Görüşmeye gelirken “Nereden başlayacağım, ne söyleyeceğim?” kaygısı son derece yaygındır ve bu belirsizlik sürecin doğal bir parçasıdır.</p>

<h2>İlk Görüşmede Neler Konuşulur?</h2>
<ul>
  <li><strong>Sizi Görüşmeye Getiren Neden:</strong> Son dönemde sizi zorlayan duygular, düşünceler, ilişkisel meseleler veya yaşam olayları dinlenir.</li>
  <li><strong>Beklentiler ve Sorular:</strong> Görüşme sürecinden ne beklediğiniz, aklınızdaki soru işaretleri ve daha önceki deneyimleriniz varsa bunlar ele alınır.</li>
  <li><strong>Çerçeve ve Gizlilik:</strong> 45 dakikalık seans süresi, görüşme sıklığı, gizlilik ilkesi ve çalışma yaklaşımı açıkça paylaşılır.</li>
</ul>

<h2>15 Dakikalık Ücretsiz Ön Görüşme</h2>
<p>İlk seansa başlamadan önce kısa bir ön görüşme yapmak, iletişim dilinin ve yaklaşımın size uygun olup olmadığını hissetmenize yardımcı olur. Ön görüşmede hiçbir başlama zorunluluğu bulunmaz.</p>`
  },
  {
    id: "psikolog-seans-suresi-ve-planlama",
    title: "Psikolog Seans Süresi Ne Kadardır ve Görüşmeler Nasıl Planlanır?",
    category: "Terapi Süreci",
    date: "2026-12-05",
    createdAt: "2026-12-05T10:10:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=800&auto=format&fit=crop",
    excerpt: "Yetişkin bireysel psikolojik görüşmeler standart olarak 45 dakika sürer. Seans sıklığı ihtiyaca göre haftada bir veya iki kez olacak şekilde birlikte planlanır.",
    content: `<p><strong>Yetişkin bireysel görüşmeler standart psikanalitik çerçeveye uygun olarak 45 dakika sürer.</strong> Bu süre, hem konuşulan duygusal malzemenin derinleşebilmesi hem de seans sonrasında zihnin yaşantıyı sindirebilmesi için dengeli bir çerçeve sunar.</p>

<h2>Görüşme Sıklığı Nasıl Belirlenir?</h2>
<p>Sürecin süreklilik kazanması için görüşmeler çoğunlukla haftada bir kez, aynı gün ve saatte yapılır. Yoğun geçiş dönemlerinde veya daha derinlikli çalışma ihtiyacında haftada iki seans olarak da planlanabilir.</p>

<h2>Yüz Yüze ve Online Planlama</h2>
<p>Görüşmeler Ankara Çankaya'da bulunan ofisimizde yüz yüze ya da Türkiye'nin tüm şehirleri ve yurt dışından katılan danışanlar için görüntülü online formatta yürütülür. Her iki formatta da süre, gizlilik ve etik çerçeve birebir aynıdır.</p>`
  },
  {
    id: "ankara-cankaya-psikolog-secimi",
    title: "Ankara Çankaya'da Psikolog Seçerken Nelere Dikkat Edilmelidir?",
    category: "Genel Bilgilendirme",
    date: "2026-12-05",
    createdAt: "2026-12-05T10:15:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    excerpt: "Ankara Çankaya'da psikolog ararken psikoloji lisans eğitimi, çalışılan psikoterapi yaklaşımı, etik gizlilik çerçevesi ve ilk tanışma izlenimi belirleyici ölçütlerdir.",
    content: `<p><strong>Ankara Çankaya'da psikolog seçerken yalnızca konum yakınlığına değil, mesleki yetkinliğe, çalışılan psikoterapi ekolüne ve etik çerçeveye dikkat edilmelidir.</strong> Terapide kalıcı dönüşümü sağlayan en önemli unsur, güvenilir bir terapötik ilişki kurabilmektir.</p>

<h2>Psikolog Seçiminde Temel Kriterler</h2>
<ul>
  <li><strong>Psikoloji Lisans Eğitimi ve Klinik Yaklaşım:</strong> Görüşmeyi yürütecek kişinin psikoloji lisans diplomasına ve belirli bir psikoterapi ekolünde (örneğin varoluşçu ve psikanalitik yaklaşım) düzenli eğitim ile süpervizyon geçmişine sahip olması önemlidir.</li>
  <li><strong>Net Çerçeve ve Gizlilik:</strong> Seans süresinin (45 dakika), görüşme sıklığının ve tam gizlilik ilkelerinin en baştan şeffaf biçimde paylaşılması güven oluşturur.</li>
  <li><strong>Kişisel Uyum ve Ön Görüşme:</strong> Sürece başlamadan önce yapılan kısa bir ön görüşme, kendinizi anlaşılmış ve güvende hissedip hissetmediğinizi görmenizi sağlar.</li>
</ul>

<h2>Çankaya'da Yüz Yüze ve Online Destek</h2>
<p>Psikolog Furkan Manav ile Çankaya'da bulunan ofisimizde yüz yüze ya da konumdan bağımsız online yetişkin bireysel görüşmeler için 15 dakikalık ücretsiz ön görüşme planlayabilirsiniz.</p>`
  },
  {
    id: "online-psikolog-gorusmesi-nasil-yapilir",
    title: "Online Psikolog Görüşmesi Nasıl Yapılır ve Yüz Yüze Kadar Etkili midir?",
    category: "Online Görüşme",
    date: "2026-12-05",
    createdAt: "2026-12-05T10:20:00.000Z",
    featuredImage: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?q=80&w=800&auto=format&fit=crop",
    excerpt: "Online psikolog görüşmesi, gizli ve sessiz bir ortamda güvenli görüntülü bağlantı üzerinden 45 dakikalık seanslar halinde yapılır; klinik araştırmalara göre yüz yüze görüşme kadar etkilidir.",
    content: `<p><strong>Online psikolog görüşmesi, internet bağlantısı olan telefon veya bilgisayar üzerinden güvenli görüntülü görüşme bağlantısıyla 45 dakika boyunca gerçekleştirilir.</strong> Güncel klinik araştırmalar, online bireysel görüşmelerin terapötik ittifak ve etkililik açısından yüz yüze görüşmelerle eşdeğer sonuçlar verdiğini göstermektedir.</p>

<h2>Online Görüşme Kimler İçin Uygundur?</h2>
<ul>
  <li>Ankara dışında yaşayan veya farklı bir şehirde düzenini kuran yetişkinler.</li>
  <li>Yurt dışında yaşayıp kendi ana dilinde psikolojik destek almak isteyenler.</li>
  <li>Yoğun çalışma temposu veya trafik nedeniyle ofise düzenli gelmekte zorlananlar.</li>
</ul>

<h2>Verimli Bir Online Seans İçin Öneriler</h2>
<p>Görüşme sırasında üçüncü kişilerin bulunmadığı sakin bir odada olmak, kulaklık kullanmak ve kesintisiz bir internet bağlantısı sağlamak seansın derinliğini ve mahremiyetini korur. Sürece başlamadan önce 15 dakikalık ücretsiz ön görüşme ile online formatı deneyimleyebilirsiniz.</p>`
  },
  ...SEO_EXTRA_FAQS
];
