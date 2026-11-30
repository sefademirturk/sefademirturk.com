// =====================================================================
//  Sitenin çalışma kodu. Bilgilerini değiştirmek için bu dosyaya
//  dokunmana gerek yok: veriler.js ve yazilar.js yeterli.
// =====================================================================

const SAYFALAR = [
  { yol: "hakkimda", ad: "Hakkımda", ozet: "Kimim, nelerle ilgileniyorum." },
  { yol: "deneyim", ad: "Deneyim", ozet: "İş ve eğitim geçmişim." },
  { yol: "projeler", ad: "Projeler", ozet: "Geliştirdiğim işler." },
  { yol: "blog", ad: "Blog", ozet: "Teknoloji ve öğrendiklerim üzerine yazılar." },
  { yol: "iletisim", ad: "İletişim", ozet: "Bana nasıl ulaşabilirsin." },
];

const no = (i) => String(i + 1).padStart(2, "0");
const $ = (s) => document.querySelector(s);

// Kullanıcı verisini HTML'e güvenli yerleştirmek için
function kacis(m) {
  return String(m)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tarihYaz(t) {
  return new Date(t + "T00:00:00").toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function okumaSuresi(metin) {
  return Math.max(1, Math.round(metin.trim().split(/\s+/).length / 200));
}

const siraliYazilar = () => [...YAZILAR].sort((a, b) => b.tarih.localeCompare(a.tarih));

// ---------------------------------------------------------------------
//  Basit Markdown çevirici (blog içerikleri için)
// ---------------------------------------------------------------------
function satirIci(t) {
  return kacis(t)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, y, u) => {
      const dis = /^https?:/.test(u);
      return `<a href="${u}"${dis ? ' target="_blank" rel="noopener"' : ""}>${y}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function markdown(md) {
  const satirlar = md.replace(/\r/g, "").trim().split("\n");
  let html = "";
  let i = 0;
  while (i < satirlar.length) {
    const s = satirlar[i];
    if (s.startsWith("```")) {
      const kod = [];
      i++;
      while (i < satirlar.length && !satirlar[i].startsWith("```")) kod.push(satirlar[i++]);
      i++;
      html += `<pre><code>${kacis(kod.join("\n"))}</code></pre>`;
    } else if (/^###\s/.test(s)) {
      html += `<h3>${satirIci(s.slice(4))}</h3>`; i++;
    } else if (/^##\s/.test(s)) {
      html += `<h2>${satirIci(s.slice(3))}</h2>`; i++;
    } else if (/^>\s?/.test(s)) {
      const p = [];
      while (i < satirlar.length && /^>\s?/.test(satirlar[i])) p.push(satirlar[i++].replace(/^>\s?/, ""));
      html += `<blockquote>${satirIci(p.join(" "))}</blockquote>`;
    } else if (/^[-*]\s/.test(s)) {
      const li = [];
      while (i < satirlar.length && /^[-*]\s/.test(satirlar[i])) li.push(`<li>${satirIci(satirlar[i++].slice(2))}</li>`);
      html += `<ul>${li.join("")}</ul>`;
    } else if (/^\d+\.\s/.test(s)) {
      const li = [];
      while (i < satirlar.length && /^\d+\.\s/.test(satirlar[i])) li.push(`<li>${satirIci(satirlar[i++].replace(/^\d+\.\s/, ""))}</li>`);
      html += `<ol>${li.join("")}</ol>`;
    } else if (s.trim() === "") {
      i++;
    } else {
      const p = [];
      while (i < satirlar.length && satirlar[i].trim() !== "" && !/^(```|#{2,3}\s|>|[-*]\s|\d+\.\s)/.test(satirlar[i])) p.push(satirlar[i++]);
      html += `<p>${satirIci(p.join(" "))}</p>`;
    }
  }
  return html;
}

// ---------------------------------------------------------------------
//  Ortak parçalar
// ---------------------------------------------------------------------
function sayfaBasligi(index, baslik, alt) {
  return `
    <section class="sayfa-bas">
      <span class="etiket-no">${no(index)} / ${kacis(baslik)}</span>
      <h1>${kacis(baslik)}</h1>
      ${alt ? `<p class="buyuk-yazi soluk">${kacis(alt)}</p>` : ""}
    </section>`;
}

function yaziKarti(y) {
  return `
    <a class="yazi-satiri" href="#/blog/${encodeURIComponent(y.kisaAd)}">
      <div class="yazi-ust">
        <span class="kategori">${kacis(y.kategori || "Genel")}</span>
        <time>${tarihYaz(y.tarih)}</time>
      </div>
      <h3>${kacis(y.baslik)}</h3>
      <p class="soluk">${kacis(y.ozet || "")}</p>
      <span class="devam">Oku → <small>${okumaSuresi(y.icerik)} dk</small></span>
    </a>`;
}

// ---------------------------------------------------------------------
//  Sayfalar
// ---------------------------------------------------------------------
function anaSayfa() {
  const sonYazilar = siraliYazilar().slice(0, 3);
  return `
    <section class="hero">
      <div>
        <span class="etiket-no">00 / Merhaba</span>
        <h1>${kacis(SITE.isim)}</h1>
        <p class="unvan">${kacis(SITE.unvan)}</p>
        <p class="buyuk-yazi soluk">${kacis(SITE.kisaTanitim)}</p>
        <div class="butonlar">
          <a class="btn dolu" href="#/blog">Blogu oku</a>
          <a class="btn" href="#/hakkimda">Hakkımda</a>
        </div>
      </div>
      <aside class="panel">
        <div class="panel-bas"><span class="nokta"></span> ${kacis(SITE.durum)}</div>
        <dl>
          <dt>Konum</dt><dd>${kacis(SITE.konum)}</dd>
          <dt>Rol</dt><dd>${kacis(SITE.unvan)}</dd>
          <dt>Odak</dt><dd>${kacis(SITE.odak)}</dd>
          <dt>Son yazı</dt><dd>${sonYazilar[0] ? tarihYaz(sonYazilar[0].tarih) : "—"}</dd>
        </dl>
      </aside>
    </section>

    <section class="blok">
      <h2 class="blok-baslik">Rakamlarla</h2>
      <div class="rakamlar">
        ${SITE.rakamlar.map((r) => `<div><strong>${kacis(r.sayi)}</strong><span>${kacis(r.etiket)}</span></div>`).join("")}
      </div>
    </section>

    <section class="blok">
      <div class="blok-ust">
        <h2 class="blok-baslik">Son yazılar</h2>
        <a href="#/blog" class="kucuk-link">Tümü →</a>
      </div>
      <div class="yazi-listesi">${sonYazilar.map(yaziKarti).join("")}</div>
    </section>

    <section class="blok">
      <h2 class="blok-baslik">Keşfedin</h2>
      <div class="kesfet">
        ${SAYFALAR.map((s, i) => `
          <a href="#/${s.yol}" class="kesfet-kart">
            <span class="etiket-no">${no(i)}</span>
            <h3>${s.ad}</h3>
            <p class="soluk">${s.ozet}</p>
            <span class="ok">→</span>
          </a>`).join("")}
      </div>
    </section>`;
}

function hakkimdaSayfasi() {
  return `
    ${sayfaBasligi(0, "Hakkımda")}
    <section class="metin">
      ${SITE.hakkimda.map((p) => `<p>${kacis(p)}</p>`).join("")}
    </section>
    <section class="blok">
      <h2 class="blok-baslik">Yetenekler</h2>
      ${yetenekBlogu(SITE.yetenekler)}
    </section>`;
}

// Yetenekler düz liste ya da { "Kategori": [...] } biçiminde olabilir
function yetenekBlogu(y) {
  const cipler = (liste) => `<div class="cipler">${liste.map((x) => `<span class="cip">${kacis(x)}</span>`).join("")}</div>`;
  if (Array.isArray(y)) return cipler(y);
  return `<div class="yetenek-gruplari">${Object.entries(y)
    .map(([kategori, liste]) => `
      <div class="yetenek-grubu">
        <h3>${kacis(kategori)}</h3>
        ${cipler(liste)}
      </div>`)
    .join("")}</div>`;
}

function deneyimSayfasi() {
  return `
    ${sayfaBasligi(1, "Deneyim", "İş ve eğitim geçmişim.")}
    <ol class="zaman-cizelgesi">
      ${SITE.deneyim.map((d) => `
        <li>
          <span class="tarih">${kacis(d.tarih)}</span>
          <div>
            <h3>${kacis(d.rol)}</h3>
            <p class="yer">${kacis(d.yer)}</p>
            <p class="soluk">${kacis(d.aciklama)}</p>
          </div>
        </li>`).join("")}
    </ol>`;
}

function projelerSayfasi() {
  return `
    ${sayfaBasligi(2, "Projeler", "Geliştirdiğim ve üzerinde çalıştığım işler.")}
    <div class="proje-izgara">
      ${SITE.projeler.map((p, i) => `
        <article class="proje">
          <span class="etiket-no">P${no(i)}</span>
          <h3>${kacis(p.ad)}</h3>
          <p class="soluk">${kacis(p.aciklama)}</p>
          <div class="cipler kucuk">${p.etiketler.map((e) => `<span class="cip">${kacis(e)}</span>`).join("")}</div>
          ${p.link ? `<a href="${kacis(p.link)}" target="_blank" rel="noopener" class="kucuk-link">Projeye git →</a>` : ""}
        </article>`).join("")}
    </div>`;
}

function blogSayfasi(seciliKategori) {
  const tum = siraliYazilar();
  const kategoriler = ["Tümü", ...new Set(tum.map((y) => y.kategori || "Genel"))];
  const aktif = seciliKategori || "Tümü";
  const liste = aktif === "Tümü" ? tum : tum.filter((y) => (y.kategori || "Genel") === aktif);
  return `
    ${sayfaBasligi(3, "Blog", SITE.slogan)}
    <div class="blog-arac">
      <input id="arama" type="search" placeholder="Yazılarda ara…" aria-label="Yazılarda ara" />
      <div class="filtreler">
        ${kategoriler.map((k) => `<button class="filtre ${k === aktif ? "aktif" : ""}" data-kategori="${kacis(k)}">${kacis(k)}</button>`).join("")}
      </div>
    </div>
    <div id="yaziListesi" class="yazi-listesi">${liste.map(yaziKarti).join("")}</div>
    <p id="sonucYok" class="soluk gizli">Aramana uygun yazı bulunamadı.</p>`;
}

function yaziSayfasi(kisaAd) {
  const tum = siraliYazilar();
  const sira = tum.findIndex((y) => y.kisaAd === kisaAd);
  if (sira === -1) return bulunamadi();
  const y = tum[sira];
  const yeni = tum[sira - 1];
  const eski = tum[sira + 1];
  document.title = `${y.baslik} · ${SITE.isim}`;
  return `
    <article class="yazi">
      <a href="#/blog" class="kucuk-link">← Tüm yazılar</a>
      <header>
        <div class="yazi-ust">
          <span class="kategori">${kacis(y.kategori || "Genel")}</span>
          <time>${tarihYaz(y.tarih)}</time>
          <span>· ${okumaSuresi(y.icerik)} dk okuma</span>
        </div>
        <h1>${kacis(y.baslik)}</h1>
        ${y.ozet ? `<p class="buyuk-yazi soluk">${kacis(y.ozet)}</p>` : ""}
      </header>
      <div class="yazi-icerik">${markdown(y.icerik)}</div>
      <nav class="yazi-gecis">
        ${eski ? `<a href="#/blog/${encodeURIComponent(eski.kisaAd)}"><small>← Önceki</small>${kacis(eski.baslik)}</a>` : "<span></span>"}
        ${yeni ? `<a href="#/blog/${encodeURIComponent(yeni.kisaAd)}" class="sag"><small>Sonraki →</small>${kacis(yeni.baslik)}</a>` : "<span></span>"}
      </nav>
    </article>`;
}

function iletisimSayfasi() {
  return `
    ${sayfaBasligi(4, "İletişim", "Bir proje, soru ya da sadece merhaba. Yazmaktan çekinme.")}
    <div class="iletisim">
      <a class="eposta" href="mailto:${kacis(SITE.eposta)}">${kacis(SITE.eposta)}</a>
      <ul class="sosyal-liste">
        ${SITE.sosyal.map((s) => `<li><a href="${kacis(s.link)}" target="_blank" rel="noopener">${kacis(s.ad)} <span>↗</span></a></li>`).join("")}
      </ul>
    </div>`;
}

function bulunamadi() {
  return `
    <section class="sayfa-bas">
      <span class="etiket-no">404</span>
      <h1>Sayfa bulunamadı</h1>
      <p class="soluk">Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.</p>
      <p><a class="btn dolu" href="#/">Ana sayfaya dön</a></p>
    </section>`;
}

// ---------------------------------------------------------------------
//  Yönlendirme (adres çubuğundaki #/... kısmına göre sayfa gösterir)
// ---------------------------------------------------------------------
function yonlendir() {
  const yol = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("?")[0];
  const [bolum, alt] = yol.split("/");
  document.title = SITE.isim;

  const sayfalar = {
    "": anaSayfa,
    hakkimda: hakkimdaSayfasi,
    deneyim: deneyimSayfasi,
    projeler: projelerSayfasi,
    iletisim: iletisimSayfasi,
  };

  let html;
  if (bolum === "blog") html = alt ? yaziSayfasi(alt) : blogSayfasi();
  else html = (sayfalar[bolum] || bulunamadi)();

  $("#icerik").innerHTML = `<div class="gecis">${html}</div>`;
  if (bolum && bolum !== "blog" && sayfalar[bolum]) {
    const s = SAYFALAR.find((x) => x.yol === bolum);
    if (s) document.title = `${s.ad} · ${SITE.isim}`;
  } else if (bolum === "blog" && !alt) {
    document.title = `Blog · ${SITE.isim}`;
  }

  // Menüde aktif sayfayı işaretle
  document.querySelectorAll(".menu a").forEach((a) => {
    a.classList.toggle("aktif", a.dataset.yol === bolum);
  });
  $("#menu").classList.remove("acik");
  window.scrollTo(0, 0);

  if (bolum === "blog" && !alt) blogEtkilesimleri();
}

function blogEtkilesimleri() {
  let kategori = "Tümü";
  const arama = $("#arama");
  const filtrele = () => {
    const q = arama.value.toLocaleLowerCase("tr");
    const liste = siraliYazilar().filter((y) => {
      const katUygun = kategori === "Tümü" || (y.kategori || "Genel") === kategori;
      const metin = (y.baslik + " " + y.ozet + " " + y.icerik).toLocaleLowerCase("tr");
      return katUygun && metin.includes(q);
    });
    $("#yaziListesi").innerHTML = liste.map(yaziKarti).join("");
    $("#sonucYok").classList.toggle("gizli", liste.length > 0);
  };
  arama.addEventListener("input", filtrele);
  document.querySelectorAll(".filtre").forEach((b) =>
    b.addEventListener("click", () => {
      kategori = b.dataset.kategori;
      document.querySelectorAll(".filtre").forEach((x) => x.classList.toggle("aktif", x === b));
      filtrele();
    })
  );
}

// ---------------------------------------------------------------------
//  Başlangıç
// ---------------------------------------------------------------------
$("#menu").innerHTML = SAYFALAR.map(
  (s, i) => `<a href="#/${s.yol}" data-yol="${s.yol}"><span>${no(i)}</span>${s.ad}</a>`
).join("");

$("#altIsim").textContent = SITE.isim;
$("#altSlogan").textContent = SITE.slogan;
$("#yil").textContent = new Date().getFullYear();
$("#altLinkler").innerHTML =
  `<a href="mailto:${kacis(SITE.eposta)}">E-posta</a>` +
  SITE.sosyal.map((s) => `<a href="${kacis(s.link)}" target="_blank" rel="noopener">${kacis(s.ad)}</a>`).join("");

$("#menuButonu").addEventListener("click", () => $("#menu").classList.toggle("acik"));

// Tema: önce kayıtlı tercih, yoksa cihazın teması
function temaUygula(koyu) {
  document.documentElement.classList.toggle("koyu", koyu);
  $("#temaButonu").textContent = koyu ? "☀" : "☾";
}
let kayitliTema = null;
try { kayitliTema = localStorage.getItem("tema"); } catch (e) {}
temaUygula(kayitliTema ? kayitliTema === "koyu" : matchMedia("(prefers-color-scheme: dark)").matches);
$("#temaButonu").addEventListener("click", () => {
  const koyu = !document.documentElement.classList.contains("koyu");
  temaUygula(koyu);
  try { localStorage.setItem("tema", koyu ? "koyu" : "acik"); } catch (e) {}
});

window.addEventListener("hashchange", yonlendir);
yonlendir();
