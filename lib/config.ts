const CONFIG = {
  marka: "Nilia Beytepe",
  sehir: "Ankara, Beytepe",

  // ── İletişim ─────────────────────────────────────────────
  telefon: "+90 531 514 11 85",
  telefonRaw: "+905315141185", // tel: linkleri için
  whatsapp: "905315141185",
  whatsappLink: "https://wa.me/905315141185",
  adres: "Beytepe Mahallesi, Çankaya / Ankara", // TODO: tam adres
  saat: "Sal–Paz 09:00–22:00",

  // ── Sosyal ───────────────────────────────────────────────
  instagram: "https://www.instagram.com/nilia.beytepe",

  // ── Sipariş & Rezervasyon ────────────────────────────────
  ctaMetin: "Sipariş Ver",
  /** Birincil sipariş kanalı (Sipariş Ver butonları buraya gider). */
  ctaLink: "https://www.yemeksepeti.com/restaurant/nilia-beytepe", // TODO: gerçek URL
  yemeksepetiLink: "https://www.yemeksepeti.com/restaurant/nilia-beytepe", // TODO

  rezervasyonMetin: "Rezervasyon Yap",
  /** Whatsapp ile rezervasyon ön mesajı. */
  rezervasyonLink:
    "https://wa.me/905315141185?text=Merhaba%2C%20rezervasyon%20yapt%C4%B1rmak%20istiyorum.",

  // ── Google / Harita ──────────────────────────────────────
  /** Maps "Yol Tarifi" linki (yeni sekmede açılır). */
  googleMaps:
    "https://www.google.com/maps/search/?api=1&query=Nilia+Beytepe+Ankara", // TODO: işletmenin gerçek "share" linki ile değiştir
  /** "Google'da Yorum Yap" — Google Place review write URL. */
  googleYorum: "https://search.google.com/local/writereview?placeid=", // TODO: ?placeid=... ile gerçek Place ID
  /** İletişim sayfasındaki <iframe src="..."> için Google Maps embed URL'i.
   *  Geçici çözüm: search query ile embed; ileri'de Maps'ten alınan
   *  "Embed a map" iframe URL'i ile değiştirilecek (daha pin'lenmiş görünüm). */
  haritaEmbedSrc:
    "https://www.google.com/maps?q=Nilia+Beytepe+Ankara&t=&z=15&ie=UTF8&iwloc=&output=embed",

  hero: {
    ust: "Hatay'dan Sofranıza",
    baslik: "Antakya'nın\nRuhu Sofranda",
    altMetin: "Zeytinyağında yoğrulan emek, nesilden nesile taşınan lezzet",
    gorsel: "/images/son_hero.png",
    buton: "Menüyü Gör",
    butonLink: "/menu",
  },

  karsilama: {
    ust: "Nilia Beytepe",
    baslik: "Geçmişin _sıcaklığı,_\nbugünün zarafeti",
    metin:
      "Tüm ataları Hataylı iki kız kardeşin kurduğu Nilia, Antakya mutfağının köklü lezzetlerini modern bir yorumla Ankara'ya taşıyor. Burada her tabak bir hikâye, her malzeme bir emek anlatıyor.",
    gorsel: "/images/karsilama/karsilama.jpg",
  },

  kategoriler: [
    {
      baslik: "Kahvaltı & Serpme Sofra",
      altBaslik: "Hatay yöresel kahvaltısı",
      gorsel: "/images/kategoriler/kahvalti/",
      renk: "olive",
    },
    {
      baslik: "Mezeler",
      altBaslik: "Humus, muhammara, abugannuş",
      gorsel: "/images/kategoriler/mezeler/",
      renk: "olive",
    },
    {
      baslik: "Börek & Ekmek",
      altBaslik: "Kaytaz, gül böreği, biberli ekmek",
      gorsel: "/images/kategoriler/borek/",
      renk: "olive",
    },
    {
      baslik: "Tatlılar",
      altBaslik: "Künefe, kadayıf, kömbe",
      gorsel: "/images/kategoriler/tatli/",
      renk: "olive",
    },
    {
      baslik: "Granola & Pancake",
      altBaslik: "Sağlıklı kahvaltı seçenekleri",
      gorsel: "/images/kategoriler/granola/",
      renk: "olive",
    },
    {
      baslik: "Tost & Sandviç",
      altBaslik: "Antakya tostu, zahterli peynir",
      gorsel: "/images/kategoriler/tost/",
      renk: "olive",
    },
  ],

  catering: {
    ust: "Etkinlik & Davet",
    baslik: "Sofranıza _taşıyoruz_",
    metin:
      "Davetten etkinliğe, özel günden kurumsal buluşmaya — Nilia'nın Antakya lezzetleri artık her sofrada. Modern sunum, gerçek tatlar.",
    gorsel: "/images/catering/",
    ctaMetin: "Catering Teklifi Al",
  },

  kisaYazi: {
    alinti:
      '"Bizim için yemek hiçbir zaman yalnızca bir ihtiyaç olmadı; çocukluğumuzdan itibaren duygularla, anılarla ve insanlarla kurulan güçlü bir bağdı."',
    kaynakAdi: "Çisel Avcı & Nilşah Karakaya",
    kaynakRol: "Nilia Beytepe Kurucuları",
  },

  kavanozlar: {
    ust: "Üreticiden Sofranıza",
    baslik: "Hatay'ın _lezzetleri_\nkavanozda",
    metin:
      "Ev yapımı reçeller, doğal ballar, Antakya salçaları, turşular ve daha fazlası — katkısız, koruyucusuz, sadece gerçek malzeme.",
    kategoriler: [
      "Zeytin & Zeytinyağı",
      "Reçel",
      "Bal",
      "Turşu",
      "Salça & Ezme",
      "Peynir & Tahıl",
    ],
  },

  zeytinyagi: {
    ust: "Saurani Zeytinyağı",
    baslik: "Uluslararası _5 ödüllü_\nzeytinyağı",
    metin:
      "Hatay Altınözü menşeli, soğuk sıkım, natürel sızma. Ailemizin nesiller boyu sahip olduğu zeytinliklerden, erken hasatlı, polifenol zengin — asit oranı ≤ 0.5%.",
    ozellikler: [
      "Soğuk sıkım, natürel sızma",
      "Soğuk sıkım, coğrafi işaretli Altınözü",
      "Uluslararası 5 ödül",
      "Polifenol zengin, asit ≤ 0.5%",
    ],
    gorseller: [
      "/images/zeytinyagi/nilia.beytepe_1762848195_3763365891506280116_65282027504.jpg",
      "/images/zeytinyagi/nilia.beytepe_1731658896_3501731085029723632_65282027504.jpg",
      "/images/zeytinyagi/nilia.beytepe_1729670096_3485047822195474646_65282027504_1.jpg",
    ],
    oduller: [
      "/images/zeytinyagi/ödül1.svg",
      "/images/zeytinyagi/ödül2.svg",
      "/images/zeytinyagi/ödül4.svg",
      "/images/zeytinyagi/ödül3.png",
      "/images/zeytinyagi/ödül5.png",
    ],
  },

  yorumlar: [
    {
      isim: "Selin K.",
      yildiz: 5,
      metin:
        "Hatay'ı Ankara'da bulmak mümkünmüş. Serpme kahvaltı muhteşemdi, her şey taze ve gerçek lezzet.",
    },
    {
      isim: "Murat A.",
      yildiz: 5,
      metin:
        "Saurani zeytinyağını aldım, hayatımda tattığım en güzel zeytinyağı. Kesinlikle tavsiye ederim.",
    },
    {
      isim: "Ayşe D.",
      yildiz: 5,
      metin:
        "Künefe ve kadayıf gerçekten Antakya tadında. Burası özel bir yer, her ziyarette farklı bir şeyler keşfediyorsunuz.",
    },
    {
      isim: "Emre T.",
      yildiz: 5,
      metin:
        "Catering hizmetleri için tercih ettik, hem sunum hem lezzet mükemmeldi. Misafirlerimiz çok beğendi.",
    },
    {
      isim: "Zeynep B.",
      yildiz: 5,
      metin:
        "Kavanoz ürünleri evde de aynı lezzeti yaşatıyor. Özellikle ceviz reçeli ve muhammara favorim.",
    },
    {
      isim: "Hasan Y.",
      yildiz: 5,
      metin:
        "Mantısı %100 ev yapımı ve gerçekten fark ediliyor. Nilia'yı sevdim, düzenli müşterileri arasına katıldım.",
    },
  ],

  footer: {
    aciklama:
      "Hatay mutfağının köklü lezzetlerini modern bir yorumla Ankara'ya taşıyoruz. Üreticiden sofranıza.",
    logo: "Nilia",
    sayfalar: [
      { baslik: "Menü", href: "/menu" },
      { baslik: "Hakkımızda", href: "/hakkimizda" },
      { baslik: "Kavanozlar", href: "/menu#kavanozlar" },
      { baslik: "Catering", href: "/iletisim#catering" },
      { baslik: "İletişim", href: "/iletisim" },
    ],
    yasal: "© 2026 Nilia Beytepe. Tüm hakları saklıdır.",
  },

  navLinks: [
    { baslik: "Anasayfa", href: "/" },
    { baslik: "Menümüz", href: "/menu" },
    { baslik: "Hakkımızda", href: "/hakkimizda" },
    { baslik: "İletişim", href: "/iletisim" },
  ],
} as const;

export default CONFIG;
export type Config = typeof CONFIG;
