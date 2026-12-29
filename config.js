// =====================================================================
//  SEVGİLİLER GÜNÜ SİTESİ — KOLAY DÜZENLEME DOSYASI (config.js)
//  Tüm yazıları, fotoğraf notlarını, kavanoz sebeplerini ve mektubunu
//  sadece bu dosyayı düzenleyerek kolayca değiştirebilirsin!
// =====================================================================

window.SITE_CONFIG = {
  // 1) GİRİŞ ŞİFRESİ (Sevgili olduğunuz gün: GG / AA / YYYY)
  anniversary: {
    day: "30",
    month: "12",
    year: "2022",
    displayDate: "30 Aralık 2022",
  },

  // Giriş ekranı yazıları ve yanlış şifre ipuçları
  login: {
    eyebrow: "Sadece İkimize Özel",
    title: "Hoş Geldin Sevgilim",
    subtitle: "Bu sayfayı açmak için hikayemizin başladığı günü yaz.",
    buttonText: "Kapıyı Aç",
    wrongHints: [
      "Hımm, o gün değildi sanki... Bir daha dene bakalım 💭",
      "Küçük bir ipucu: Soğuk bir kış ayı ama kalbimizin en sıcak günü ❄️💗",
      "Son ipucu: Yılın bitmesine tam 1 gün kala... (GG.AA.YYYY) ✨",
    ],
  },

  // 2) KARŞILAMA VE CANLI SAYAÇ BÖLÜMÜ
  hero: {
    badge: "30 Aralık Sevgililik Yıldönümümüz",
    title: "İyi ki Varsın, İyi ki Biz",
    subtitle:
      "30 Aralık 2022'de başlayan hikayemizdeki her an, her gülüş ve her gün için iyi ki hayatımdasın.",
    counterTitle: "Birlikte Geçirdiğimiz Zaman",
    // Sayacın altındaki 4. küçük kartın yazısı (ilk 3'ü otomatik hesaplanır)
    infinityStatLabel: "Sana Olan Sevgim",
    infinityStatValue: "∞",
  },

  // 3) 9 FOTOĞRAFLIK POLAROİD ANILAR (3x3 düzen)
  gallery: {
    eyebrow: "Anı Köşemiz",
    title: "En Güzel Anılarımız",
    subtitle: "Fotoğraflara dokunup tam ekran büyütebilirsin 💕",
    photos: [
      {
        src: "images/images1.jpeg",
        caption: "Seninle her an güzel",
      },
      {
        src: "images/images2.jpeg",
        caption: "İyi ki hayatımdasın",
      },
      {
        src: "images/images3.jpeg",
        caption: "En güzel huzurum",
      },
      {
        src: "images/images5.jpeg",
        caption: "İyikim",
      },
      {
        src: "images/images6.jpeg",
        caption: "Hep el ele",
      },
      {
        src: "images/images7.jpeg",
        caption: "Kalbim hep seninle",
      },
      {
        src: "images/images8.jpeg",
        caption: "Gülüşümün sebebi",
      },
      {
        src: "images/images9.jpeg",
        caption: "En güzel manzaram",
      },
      {
        src: "images/images10.jpeg",
        caption: "Nice güzel anılara...",
      },
    ],
  },

  // 4) "SENİ NEDEN SEVİYORUM?" KAVANOZU (10 seçilmiş sebep — sırayla çıkar)
  jar: {
    eyebrow: "Sevgi Kavanozu",
    title: "Seni Neden Seviyorum?",
    subtitle: "Kavanoza ya da butona dokun, içinden sana özel bir sebep çek.",
    buttonText: "Bir Sebep Çek",
    emptyPrompt: "İlk sebebini çekmek için kavanoza dokun 💕",
    reasons: [
      "Gülüşünle en kötü günümü bile bir saniyede güzelleştirebildiğin için.",
      "Yanındayken kendim olabildiğim, hiçbir şey gizlemek zorunda kalmadığım için.",
      "Bana her baktığında kendimi dünyanın en şanslı insanı gibi hissettirdiğin için.",
      "Elini tuttuğumda içimi kaplayan o tarif edilemez huzur için.",
      "Beraber saçma sapan şeylere saatlerce gülebildiğimiz için.",
      "Beni sadece güzel günlerimde değil, zor anlarımda da hiç bırakmadığın için.",
      "Gözlerinin içinin parladığı o anlara bakmaya doyamadığım için.",
      "Bana her gün daha iyi bir insan olma isteği verdiğin için.",
      "Sarıldığında dünyadaki bütün dertleri dışarıda bırakabildiğimiz için.",
      "Triplerinin bile birkaç dakika sonra tatlıya bağlanmasına dayanamayıp güldüğüm için.",
    ],
  },

  // 5) EN SONDAKİ MÜHÜRLÜ AŞK MEKTUBU (Burayı kendi sözlerinle düzenleyebilirsin!)
  letter: {
    eyebrow: "Sana Özel Bir Not",
    title: "Kalbimin En Derininden...",
    subtitle: "Mektubu okumak için zarfın üzerindeki kalp mühürüne dokun 💌",
    envelopeHint: "Açmak için dokun",
    dateLabel: "30 Aralık Sevgililik Yıldönümümüz",
    greeting: "Canım Sevgilim,",
    // Her tırnak içi bir paragraf olur. İstediğin kadar paragraf ekleyip silebilirsin.
    paragraphs: [
      "30 Aralık 2022'de hayatıma girdiğin günden beri her şey daha anlamlı, daha renkli ve çok daha güzel. Seninle geçen her gün bana ne kadar şanslı olduğumu tekrar tekrar hatırlatıyor.",
      "Bazen kelimeler içimdekileri anlatmaya yetmiyor ama bilmeni istiyorum ki; gülüşün, sesin, varlığın ve bana kattığın o tarifsiz huzur hayatımın en değerli parçası. İyi günde de zor günde de elini hiç bırakmadan hep yanında olmak istiyorum.",
      "Bu küçük siteyi sadece ikimize özel bir hatıra olsun diye hazırladım. Ne zaman özlersen ya da gülümsemek istersen açıp kavanozdan bir sebep çekebilir, anılarımıza bakabilirsin.",
      "Yıldönümümüz kutlu olsun sevgilim. Birlikte yaşlanacağımız, kahkahalarımızın hiç eksilmeyeceği nice güzel yıllarımız olsun. Seni çok ama çok seviyorum.",
    ],
    closing: "Sonsuza dek senin,",
    signature: "Sevgilin ♡",
  },

  // BONUS: Mektubun altındaki tatlı mini soru (İstemezsen enabled: false yapabilirsin)
  funQuestion: {
    enabled: true,
    question: "Nice Sevgililer Günlerine beraber miyiz?",
    yesText: "Evet, Sonsuza Kadar 💕",
    noText: "Hayır",
    yesMessage: ":D İyi ki hayatımdasın, seni çok seviyorum ❤️",
    noTaunts: [
      "Emin misin? 🥺",
      "Yakalaması zor! 😄",
      "Bence Evet'e bas 💗",
      "O buton bozuk galiba 🤭",
      "Kaçıyorum yakalayamazsın ✨",
    ],
  },

  // ALT BİLGİ (Footer)
  footer: {
    text: "30.12.2022 — Sonsuza Dek ♡",
  },
};
