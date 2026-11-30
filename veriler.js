// =====================================================================
//  SİTE BİLGİLERİ — Kendi bilgilerini buraya yaz.
//  (Blog yazıları ayrı dosyada: yazilar.js)
//
//  >>> ile işaretli satırlar hâlâ örnek bilgi, kendi bilginle değiştir.
// =====================================================================
const SITE = {
  isim: "Sefa Demirtürk",
  unvan: "Sistem Mühendisi",
  slogan: "Teknoloji, yapay zekâ ve öğrendiklerim üzerine notlar.",
  kisaTanitim:
    "Gömülü sistemlerden ağ altyapısına, siber güvenlikten yapay zekâya uzanan alanlarda sahada gerçekten çalışan çözümler üretiyorum. Öğrendiklerimi blogumda paylaşıyorum.",
  konum: "İstanbul",
  odak: "Siber Güvenlik · Gömülü Sistemler · Yapay Zekâ",
  durum: "Yeni projelere ve iş fırsatlarına açığım",

  // Ana sayfadaki rakamlar
  rakamlar: [
    { sayi: "3+", etiket: "Yıl deneyim" },      // >>> kendi rakamını yaz
    { sayi: "10+", etiket: "Tamamlanan proje" }, // >>> kendi rakamını yaz
    { sayi: "5", etiket: "Sertifika" },          // >>> kendi rakamını yaz
    { sayi: "30+", etiket: "Teknoloji & araç" },
  ],

  // Her satır ayrı bir paragraf olarak görünür
  hakkimda: [
    "Merhaba, ben Sefa. Elektronik mühendisiyim. Donanımdan yazılıma, ağ altyapısından yapay zekâya uzanan geniş bir alanda çalışıyorum.",
    "Gömülü sistemler, ağ teknolojileri, siber güvenlik ve veri biliminin kesişiminde; güvenilir ve sahada gerçekten çalışan çözümler üretmeyi seviyorum.",
    "Bir yanda STM32 ve FPGA ile donanıma en yakın katmanda, diğer yanda SIEM ve ağ altyapısıyla kurumsal sistemlerin güvenliğinde, bir yanda da derin öğrenme modelleriyle veriden anlam çıkarmakla uğraşıyorum. Bu blogda bu alanlarda öğrendiklerimi paylaşıyorum.",
  ],

  // Yetenekler kategorilere ayrıldı. Yeni kategori ekleyebilir,
  // listelere yeni madde ekleyip çıkarabilirsin.
  yetenekler: {
    "Programlama": ["Python", "C", "C++", "VHDL", "MATLAB", "Bash / Shell"],
    "Gömülü Sistemler & Elektronik": ["STM32", "FPGA (Xilinx)", "Raspberry Pi", "UART / I2C", "Linux"],
    "Ağ & Altyapı": ["Cisco QoS", "Citrix ADC", "Active Directory"],
    "Siber Güvenlik": ["SIEM", "IBM QRadar"],
    "Yapay Zekâ & Veri": ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "OpenCV", "Pandas", "NumPy"],
    "Araçlar & Platformlar": ["Docker", "Kafka", "Grafana", "Node.js", "Git", "Vercel"],
  },

  deneyim: [
    {
      tarih: "2024 — Günümüz",             // >>>
      rol: "Sistem Mühendisi",              // >>>
      yer: "Şirket Adı",                    // >>>
      aciklama: "Bu pozisyonda neler yaptığını kısaca yaz.", // >>>
    },
    {
      tarih: "2022 — 2024",                 // >>>
      rol: "Önceki Pozisyon",               // >>>
      yer: "Önceki Şirket",                 // >>>
      aciklama: "Öğrendiklerin ve katkıların.", // >>>
    },
    {
      tarih: "2018 — 2022",                 // >>>
      rol: "Lisans, Elektronik Mühendisliği",
      yer: "Üniversite Adı",                // >>>
      aciklama: "Eğitim bilgilerini, bitirme projeni buraya yazabilirsin.", // >>>
    },
  ],

  projeler: [
    {
      ad: "sefademirturk.com",
      aciklama: "Kişisel sitem ve blogum. Saf HTML, CSS ve JavaScript ile yazıldı, Vercel üzerinde yayında.",
      etiketler: ["HTML", "CSS", "JavaScript", "Vercel"],
      link: "https://sefademirturk.com",
    },
    {
      ad: "Proje 2",                         // >>> örn. bir STM32 / FPGA projen
      aciklama: "İkinci projenin kısa açıklaması.", // >>>
      etiketler: ["C", "STM32"],             // >>>
      link: "",
    },
    {
      ad: "Proje 3",                         // >>> örn. bir yapay zekâ / görüntü işleme projen
      aciklama: "Üçüncü projenin kısa açıklaması. Linki yoksa boş bırak.", // >>>
      etiketler: ["Python", "PyTorch"],      // >>>
      link: "",
    },
  ],

  eposta: "iletisim@sefademirturk.com",
  sosyal: [
    { ad: "LinkedIn", link: "https://linkedin.com/" }, // >>> kendi profil linkin
    { ad: "GitHub", link: "https://github.com/sefademirturk" },
  ],
};
