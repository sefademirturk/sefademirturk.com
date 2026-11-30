// =====================================================================
//  BLOG YAZILARI
//
//  Yeni yazı eklemek için aşağıdaki listeye bir blok kopyala-yapıştır yap.
//  - kisaAd: adres çubuğunda görünecek ad (Türkçe karakter ve boşluk kullanma)
//  - tarih:  YYYY-AA-GG biçiminde (yazılar tarihe göre otomatik sıralanır)
//  - icerik: yazının kendisi. Ters tırnak ( ` ) içinde yaz.
//
//  İçerikte kullanabileceğin biçimler:
//    ## Ara başlık          ### Küçük başlık
//    **kalın**  *italik*  `kod`
//    [link yazısı](https://adres.com)
//    ![resim açıklaması](resim-adresi.jpg)
//    - madde              1. numaralı madde
//    > alıntı
//    ``` ile başlayıp ``` ile biten kod bloğu
//  Paragraflar arasında bir boş satır bırak.
// =====================================================================
const YAZILAR = [
  {
    kisaAd: "merhaba-dunya",
    baslik: "Merhaba Dünya: Bu Blog Neden Var?",
    tarih: "2026-11-30",
    kategori: "Genel",
    ozet: "İlk yazı. Bu blogu neden açtığımı ve burada neler paylaşacağımı anlatıyorum.",
    icerik: `
Uzun zamandır öğrendiklerimi bir yerde toplamak istiyordum. Sonunda kendi sitemi kurdum ve bu blog doğdu.

## Burada neler olacak?

- Yazılım geliştirirken öğrendiğim **pratik notlar**
- Denediğim araçlar ve teknolojiler hakkında izlenimler
- Kariyer ve öğrenme üzerine kişisel düşünceler

## Neden kendi sitem?

Başka platformlar da var ama kendi alan adımda, kendi kurallarımla yazmak hoşuma gidiyor. Ayrıca bu site, tamamen *HTML, CSS ve JavaScript* ile yazıldı.

> Öğrenmenin en iyi yolu, öğrendiğini başkasına anlatmaktır.

Görüşmek üzere!
`,
  },
  {
    kisaAd: "vercel-ile-site-yayinlama",
    baslik: "Vercel ile Ücretsiz Site Yayınlama ve SSL",
    tarih: "2026-11-28",
    kategori: "Web",
    ozet: "Statik bir siteyi GitHub ve Vercel ile birkaç dakikada yayına almak, kendi alan adını bağlamak.",
    icerik: `
Bu siteyi yayına alırken izlediğim adımları not ettim.

## 1. Kodu GitHub'a yükle

Yeni bir repo aç ve dosyaları yükle. Bu kadar.

## 2. Vercel'e bağla

Vercel'de **Add New → Project** ile repoyu seç ve *Deploy* de. Birkaç saniye içinde site yayında.

## 3. Alan adını bağla

Alan adını aldığın firmanın DNS panelinde şu kayıtları gir:

\`\`\`
A      @     76.76.21.21
CNAME  www   cname.vercel-dns.com
\`\`\`

SSL sertifikası otomatik ve ücretsiz geliyor. Ayrıntılar için [Vercel dokümanı](https://vercel.com/docs/domains/working-with-ssl).
`,
  },
  {
    kisaAd: "javascript-ipuclari",
    baslik: "Her Gün Kullandığım 5 JavaScript İpucu",
    tarih: "2026-11-20",
    kategori: "JavaScript",
    ozet: "Kodumu kısaltan ve okunur yapan küçük ama etkili JavaScript alışkanlıkları.",
    icerik: `
Bunlar büyük sırlar değil ama her gün işime yarıyorlar.

## 1. Optional chaining

\`\`\`js
const sehir = kullanici?.adres?.sehir ?? "Bilinmiyor";
\`\`\`

## 2. Destructuring

\`\`\`js
const { ad, yas } = kullanici;
\`\`\`

## 3. Template literal

Metin birleştirmek için \`+\` yerine ters tırnak kullan.

## 4. Array metotları

\`map\`, \`filter\` ve \`reduce\` ile çoğu döngüyü tek satıra indirebilirsin.

## 5. Erken dönüş

İç içe \`if\` blokları yerine fonksiyonun başında koşulu kontrol edip \`return\` et. Kod çok daha okunur olur.
`,
  },
];
