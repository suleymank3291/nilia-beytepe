export type MenuItem = {
  isim: string;
  aciklama?: string;
  fiyat: string;
  gorsel: string;
};

export type Kategori = {
  isim: string;
  /** "duo" → yan yana iki büyük görselli vitrin; varsayılan liste. */
  layout?: "list" | "duo";
  urunler: MenuItem[];
};

export const MENU_KATEGORILER: Kategori[] = [
  {
    isim: "Serpme Kahvaltılar",
    layout: "duo",
    urunler: [
      {
        isim: "Mini Gastronomi Kahvaltısı",
        aciklama:
          "Antakya Peynirleri Tabağı (Çörekotlu Lavaş Peyniri ve Tuzsuz Dil Peyniri), Biberli Ekmek, Haşlanmış yumurta veya göz yumurta, Hatay Halhalı Kırma Yeşil Zeytin, Antakya Humus, Söğüş Tabağı, Turunç Reçeli, Tahin-Pekmez, 1 bardak Çay veya Filtre Kahve seçeneği",
        fiyat: "780 ₺",
        gorsel: "/images/menu/kahvalti1.jpg",
      },
      {
        isim: "Geleneksel Kahvaltı Tabağı",
        aciklama:
          "Sahanda yumurta, Patates kızartması, Peynir çeşitleri, Sahanda Sucuk, Süzme bal, Tereyağı, Kakaolu Fındık Kreması, Siyah ve halhalı yeşil zeytin, Yeşillik tabağı, Simit, 1 bardak çay veya filtre kahve seçeneği",
        fiyat: "750 ₺",
        gorsel: "/images/menu/kahvalti2.jpg",
      },
    ],
  },
  {
    isim: "Artizan Sabah Lezzetleri",
    urunler: [
      {
        isim: "Kasap Sucuk",
        fiyat: "330 ₺",
        gorsel: "/images/menu/sucuk.jpg",
      },
      {
        isim: "Salçalı Tuzlu Yoğurt Kavurması",
        aciklama: "Biber salçası, soğan",
        fiyat: "250 ₺",
        gorsel: "/images/menu/kavurma.jpg",
      },
      {
        isim: "Antakya Halhalı Zeytin Kavurması",
        aciklama:
          "Soğuk sıkım sızma zeytinyağı, çekirdeksiz halhalı zeytin, Antakya biber salçası, Antakya domates salçası, Antakya kimyon ve pul biberi, kuru domates",
        fiyat: "250 ₺",
        gorsel: "/images/menu/zeytin.jpg",
      },
      {
        isim: "Antakya Sanayi Tostu",
        aciklama: "Özel Antakya tost ekmeği, özel salçalı sos, kaşar, sucuk",
        fiyat: "420 ₺",
        gorsel: "/images/menu/tost1.jpg",
      },
      {
        isim: "Antakya Peynirli Zahterli Tost",
        aciklama:
          "Antakya biber salçası, zahter, Antakya dil peyniri, kuru domates, halhalı zeytin",
        fiyat: "375 ₺",
        gorsel: "/images/menu/tost2.jpg",
      },
      {
        isim: "Antakya Biberli Ekmek Tost",
        aciklama: "Biberli ekmek içerisine Antakya dil peyniri ile",
        fiyat: "315 ₺",
        gorsel: "/images/menu/biberliekmek.jpg",
      },
      {
        isim: "Zeytinyağlı & Toz Zahterli Labne",
        fiyat: "215 ₺",
        gorsel: "/images/menu/labne.jpg",
      },
      {
        isim: "Tuzlu Yoğurtlu Yumurta",
        fiyat: "305 ₺",
        gorsel: "/images/menu/yumurta.jpg",
      },
      {
        isim: "Nilia Pancake Tabağı",
        aciklama: "Meyve ve kakaolu fındık kreması ile",
        fiyat: "405 ₺",
        gorsel: "/images/menu/pancake.jpg",
      },
      {
        isim: "Sütlü Biber",
        aciklama:
          "Taze biberlerin un ve tereyağıyla kavrulup sütle yumuşacık bir kıvam aldığı, üzerine eriyen kaşarla zenginleşen sıcak ve kremamsı bir lezzet",
        fiyat: "350 ₺",
        gorsel: "/images/menu/sutlubiber.jpg",
      },
      {
        isim: "Pişi Tabağı",
        aciklama: "Söğüş, zeytin, top peynir",
        fiyat: "295 ₺",
        gorsel: "/images/menu/pisi.jpg",
      },
    ],
  },
  {
    isim: "Omlet & Sıcaklar",
    urunler: [
      {
        isim: "Omlet Kahvaltı Tabakları",
        aciklama:
          "Köy tereyağında 2 köy yumurtası, yeşillik, patates kızartması veya pişi, reçel, peynir çeşitleri, halhalı zeytin · Sebzeli +50 ₺ · Sucuklu +90 ₺ · Peynirli +45 ₺",
        fiyat: "520 ₺",
        gorsel: "/images/menu/menemen.jpg",
      },
      {
        isim: "Menemen",
        fiyat: "350 ₺",
        gorsel: "/images/menu/menemen.jpg",
      },
      {
        isim: "Sigara Böreği",
        fiyat: "240 ₺",
        gorsel: "/images/menu/sigara.jpg",
      },
      {
        isim: "Patates Kızartması",
        fiyat: "270 ₺",
        gorsel: "/images/menu/patates.jpg",
      },
      {
        isim: "Köy Kızartma Tabağı",
        aciklama: "Yoğurt ve domatesli özel sos ile",
        fiyat: "360 ₺",
        gorsel: "/images/menu/kizartma.jpg",
      },
      {
        isim: "Çi Börek",
        aciklama: "Yoğurt ve domatesli özel sos ile",
        fiyat: "360 ₺",
        gorsel: "/images/menu/ciborek.jpg",
      },
    ],
  },
  {
    isim: "Hafif & Dengeli",
    layout: "duo",
    urunler: [
      {
        isim: "Nilia Fit Granola Bowl",
        aciklama:
          "Rafine şekersiz granola, yoğun kıvamlı yoğurt, orman meyveleri, muz, %100 tahin",
        fiyat: "495 ₺",
        gorsel: "/images/menu/granola.jpg",
      },
      {
        isim: "Antakya Protein Bowl",
        aciklama:
          "Mevsim yeşillikleri, Antakya peyniri üzeri nar ekşili ve zeytinyağı soslu haşlanmış yumurta, zeytinli zahter salatası, humus, kabak çekirdeği, çöreotu",
        fiyat: "485 ₺",
        gorsel: "/images/menu/protein.jpg",
      },
    ],
  },
  {
    isim: "Kahvaltını Yarat",
    urunler: [
      {
        isim: "Bal",
        fiyat: "150 ₺",
        gorsel: "/images/menu/bal.jpg",
      },
      {
        isim: "Tereyağ",
        fiyat: "155 ₺",
        gorsel: "/images/menu/kahvalti2.jpg",
      },
      {
        isim: "Tahin-Pekmez",
        fiyat: "145 ₺",
        gorsel: "/images/menu/cevizreceli.jpg",
      },
      {
        isim: "Hatay Halhalı Kırma Yeşil Zeytin",
        fiyat: "135 ₺",
        gorsel: "/images/menu/zeytin.jpg",
      },
      {
        isim: "Akhisar Kuru Sele Siyah Zeytin",
        fiyat: "125 ₺",
        gorsel: "/images/menu/zeytin.jpg",
      },
      {
        isim: "Zahter Salatası",
        fiyat: "135 ₺",
        gorsel: "/images/menu/cevizlibiber.jpg",
      },
      {
        isim: "Kızartma Antakya Peyniri",
        fiyat: "185 ₺",
        gorsel: "/images/menu/peynir.jpg",
      },
      {
        isim: "Haşlanmış Yumurta",
        fiyat: "65 ₺",
        gorsel: "/images/menu/yumurta.jpg",
      },
      {
        isim: "Antakya Humus",
        fiyat: "155 ₺",
        gorsel: "/images/menu/humus.jpg",
      },
      {
        isim: "Antakya Cevizli Biber (Muhammara)",
        fiyat: "165 ₺",
        gorsel: "/images/menu/cevizlibiber.jpg",
      },
      {
        isim: "Antakya Peynir Tabağı",
        fiyat: "265 ₺",
        gorsel: "/images/menu/peynir.jpg",
      },
      {
        isim: "Soğanlı Tuzlu Yoğurt Kavurma (Sıcak)",
        fiyat: "250 ₺",
        gorsel: "/images/menu/kavurma.jpg",
      },
      {
        isim: "Zeytinyağlı Tuzlu Yoğurt (Soğuk)",
        fiyat: "145 ₺",
        gorsel: "/images/menu/yogurt-soguk.jpg",
      },
      {
        isim: "Ankara Simidi",
        fiyat: "65 ₺",
        gorsel: "/images/menu/kahvalti2.jpg",
      },
      {
        isim: "Antakya Ceviz Reçeli",
        fiyat: "145 ₺",
        gorsel: "/images/menu/cevizreceli.jpg",
      },
      {
        isim: "Antakya Turunç Reçeli",
        fiyat: "130 ₺",
        gorsel: "/images/menu/turuncreceli.jpg",
      },
      {
        isim: "Antakya Kireçte Çıtır Kabak Tatlısı",
        fiyat: "150 ₺",
        gorsel: "/images/menu/kabak.jpg",
      },
    ],
  },
];
