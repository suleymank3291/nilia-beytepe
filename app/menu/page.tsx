"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CONFIG from "@/lib/config";
import { MENU_KATEGORILER, type Kategori } from "@/lib/menu-data";

const ANIM = "540ms cubic-bezier(0.4,0,0.2,1)";
const NAVBAR_H = 64;
const TAB_BAR_H = 76;
const STICKY_TOP = NAVBAR_H; // tab bar yapışınca navbar'ın altında oturuyor

/* ─── Kategori başlığı (her layout için aynı) ─── */
function KategoriBaslik({ isim }: { isim: string }) {
  return (
    <>
      <p
        className="mb-3"
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 10,
          fontWeight: 300,
          letterSpacing: "0.4em",
          textTransform: "uppercase",
          color: "rgba(223,221,198,0.55)",
        }}
      >
        Kategori
      </p>
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          color: "#DFDDC6",
          fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)",
          lineHeight: 1.05,
          fontWeight: 300,
          letterSpacing: "-0.005em",
        }}
      >
        {isim}
      </h2>
    </>
  );
}

/* ─── Yan yana iki büyük resim — Serpme Kahvaltılar / Hafif & Dengeli ─── */
function DuoUrunListesi({ kategori }: { kategori: Kategori }) {
  return (
    <div
      style={{
        paddingTop: "clamp(2.5rem, 5vw, 3.5rem)",
        paddingBottom: "clamp(2.5rem, 5vw, 3.5rem)",
        paddingLeft: "clamp(1.5rem, 3.5vw, 3.5rem)",
        paddingRight: "clamp(1.5rem, 3.5vw, 3.5rem)",
      }}
    >
      <KategoriBaslik isim={kategori.isim} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "clamp(1.75rem, 3vw, 3rem)",
          marginTop: "clamp(2rem, 4vw, 3rem)",
        }}
      >
        {kategori.urunler.map((urun) => (
          <article
            key={urun.isim}
            style={{ display: "flex", flexDirection: "column" }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: 460,
                marginLeft: "auto",
                marginRight: "auto",
                aspectRatio: "5 / 4",
                borderRadius: "1rem",
                overflow: "hidden",
                boxShadow:
                  "0 1px 0 rgba(255,255,255,0.06) inset, 0 14px 32px -14px rgba(0,0,0,0.32)",
              }}
            >
              <Image
                src={urun.gorsel}
                alt={urun.isim}
                fill
                sizes="(max-width: 768px) 90vw, 460px"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div
              style={{
                marginTop: "1.25rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: 14,
              }}
            >
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  color: "#DFDDC6",
                  fontSize: "clamp(1.35rem, 2vw, 1.9rem)",
                  lineHeight: 1.15,
                  fontWeight: 400,
                  letterSpacing: "-0.005em",
                }}
              >
                {urun.isim}
              </h3>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  color: "#C8908A",
                  fontSize: "clamp(1.05rem, 1.4vw, 1.25rem)",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {urun.fiyat}
              </p>
            </div>

            {urun.aciklama && (
              <p
                style={{
                  marginTop: 12,
                  fontFamily: "'Jost', sans-serif",
                  color: "rgba(223,221,198,0.62)",
                  fontSize: "0.88rem",
                  lineHeight: 1.65,
                  fontWeight: 300,
                  letterSpacing: "0.005em",
                }}
              >
                {urun.aciklama}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

/* ─── Liste düzeni (varsayılan) ─── */
function ListeUrunListesi({ kategori }: { kategori: Kategori }) {
  return (
    <div className="py-10 md:py-14 px-6 md:px-14">
      <KategoriBaslik isim={kategori.isim} />

      <ul className="flex flex-col mt-10">
        {kategori.urunler.map((urun) => (
          <li
            key={urun.isim}
            className="flex items-center gap-5 md:gap-7 py-6 border-b"
            style={{ borderColor: "rgba(223,221,198,0.14)" }}
          >
            <div
              className="relative flex-shrink-0 overflow-hidden"
              style={{
                width: "clamp(72px, 8vw, 104px)",
                height: "clamp(72px, 8vw, 104px)",
                borderRadius: "50%",
                boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
              }}
            >
              <Image
                src={urun.gorsel}
                alt={urun.isim}
                fill
                sizes="(max-width: 768px) 72px, 104px"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div className="flex-1 min-w-0 overflow-hidden">
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  color: "#DFDDC6",
                  fontSize: "clamp(1.15rem, 1.6vw, 1.5rem)",
                  fontWeight: 400,
                  lineHeight: 1.2,
                }}
              >
                {urun.isim}
              </p>
              {urun.aciklama && (
                <p
                  className="mt-2"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    color: "rgba(223,221,198,0.6)",
                    fontSize: "0.85rem",
                    lineHeight: 1.55,
                    fontWeight: 300,
                    letterSpacing: "0.005em",
                  }}
                >
                  {urun.aciklama}
                </p>
              )}
            </div>

            <p
              className="flex-shrink-0 ml-2"
              style={{
                fontFamily: "'Jost', sans-serif",
                color: "#C8908A",
                fontSize: "clamp(1rem, 1.4vw, 1.2rem)",
                fontWeight: 500,
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
              }}
            >
              {urun.fiyat}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── Dispatcher: kategori.layout'a göre doğru görünümü seç ─── */
function UrunListesi({ kategori }: { kategori: Kategori }) {
  if (kategori.layout === "duo") {
    return <DuoUrunListesi kategori={kategori} />;
  }
  return <ListeUrunListesi kategori={kategori} />;
}

/* ─── Ana sayfa ──────────────────────────────────────────────────── */
function MenuPageInner() {
  const searchParams = useSearchParams();
  const [aktifKat, setAktifKat] = useState(() => {
    const k = searchParams.get("kat");
    const n = k ? parseInt(k, 10) : 0;
    return isNaN(n)
      ? 0
      : Math.max(0, Math.min(n, MENU_KATEGORILER.length - 1));
  });
  const [animating, setAnimating] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);
  const [prevKat, setPrevKat] = useState(0);
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [sectionHeight, setSectionHeight] = useState<number | "auto">("auto");

  // Navbar menü sayfasında her zaman koyu (dark=true) → height: 64.
  // Yine de güvenlik için scrollY > 48 ile sticky top'u senkronize ediyoruz.
  useEffect(() => {
    const onScroll = () => setNavbarScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const stickyTop = navbarScrolled ? 64 : 80;

  // ── Kategori değiştikten sonra inner scroll yüksekliğini ölç ──
  useEffect(() => {
    const t = setTimeout(() => {
      const inner = document.getElementById("menu-scroll-active");
      const tabBar = document.getElementById("menu-tab-bar");
      const tabH = tabBar?.offsetHeight ?? TAB_BAR_H;
      const cardOuterOffset = stickyTop + tabH + 32; // top sticky + altta payanda
      const cardHeight = window.innerHeight - cardOuterOffset;
      if (inner) {
        const scrollH = inner.scrollHeight;
        setSectionHeight(Math.max(scrollH, cardHeight));
      } else {
        setSectionHeight(cardHeight);
      }
    }, 120);
    return () => clearTimeout(t);
  }, [aktifKat, animating, stickyTop]);

  // ── Scroll-jacking: sayfa scroll'u kart içinin scrollTop'una bağlanır ──
  useEffect(() => {
    const onScroll = () => {
      const section = document.getElementById("sticky-section");
      const inner = document.getElementById("menu-scroll-active");
      if (!section || !inner) return;
      const tabBar = document.getElementById("menu-tab-bar");
      const tabH = tabBar?.offsetHeight ?? TAB_BAR_H;
      const cardTop = stickyTop + tabH + 16; // sticky position'ı

      const rect = section.getBoundingClientRect();
      if (rect.top <= cardTop) {
        inner.scrollTop = cardTop - rect.top;
      } else {
        inner.scrollTop = 0;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [stickyTop]);

  const switchKat = (i: number) => {
    if (i === aktifKat || animating) return;
    setPrevKat(aktifKat);
    setDir(i > aktifKat ? 1 : -1);
    setAktifKat(i);
    setAnimating(true);

    // Yeni kategoriye geçince sticky-section'ın en üstüne dön
    // (window scroll = sticky kartın başlangıç noktası)
    const section = document.getElementById("sticky-section");
    if (section) {
      const tabBar = document.getElementById("menu-tab-bar");
      const tabH = tabBar?.offsetHeight ?? TAB_BAR_H;
      const cardTop = stickyTop + tabH + 16;
      const sectionTopAbs =
        section.getBoundingClientRect().top + window.scrollY - cardTop;
      if (window.scrollY > sectionTopAbs) {
        window.scrollTo({ top: sectionTopAbs, behavior: "smooth" });
      }
    }
  };

  // Mobil swipe (yatay kategori değişimi)
  const swipeTouchStart = useRef(0);
  const onSwipeTouchStart = (e: React.TouchEvent) => {
    swipeTouchStart.current = e.touches[0].clientX;
  };
  const onSwipeTouchEnd = (e: React.TouchEvent) => {
    const diff = swipeTouchStart.current - e.changedTouches[0].clientX;
    if (diff > 60 && aktifKat < MENU_KATEGORILER.length - 1)
      switchKat(aktifKat + 1);
    else if (diff < -60 && aktifKat > 0) switchKat(aktifKat - 1);
  };

  return (
    <div style={{ backgroundColor: "#DFDDC6", overflowX: "clip" }}>
      <Navbar />

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section
        className="flex flex-col items-center text-center"
        style={{
          backgroundColor: "#DFDDC6",
          paddingTop: "clamp(8rem, 14vw, 11rem)",
          paddingBottom: "clamp(3rem, 6vw, 4.5rem)",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
        }}
      >
        <p
          className="mb-5"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 11,
            fontWeight: 300,
            letterSpacing: "0.45em",
            textTransform: "uppercase",
            color: "rgba(28,28,26,0.4)",
          }}
        >
          Nilia Beytepe
        </p>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            color: "#4D661B",
            fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
            lineHeight: 1.05,
            fontWeight: 300,
            letterSpacing: "-0.01em",
          }}
        >
          Menümüzü{" "}
          <em style={{ color: "#8C1C2E", fontStyle: "italic", fontWeight: 400 }}>
            Keşfedin
          </em>
        </h1>
        <p
          className="mt-6 max-w-lg"
          style={{
            fontFamily: "'Jost', sans-serif",
            color: "rgba(28,28,26,0.6)",
            fontSize: "0.95rem",
            lineHeight: 1.75,
            fontWeight: 300,
          }}
        >
          Antakya&apos;nın taptaze yöresel ürünleriyle hazırlanan geleneksel
          sofralarımızdan, hafif ve artizan lezzetlerimize kadar — her şey sizin
          için özenle hazırlandı.
        </p>
      </section>

      {/* ── Sticky kategori tab bar ────────────────────────────── */}
      <div
        id="menu-tab-bar"
        className="sticky z-40"
        style={{
          top: stickyTop,
          backgroundColor: "rgba(223,221,198,0.94)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderTop: "1px solid rgba(77,102,27,0.10)",
          borderBottom: "1px solid rgba(77,102,27,0.10)",
          transition: "top 0.5s ease",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 py-4 overflow-x-auto hide-scrollbar">
          <ul className="flex justify-center md:flex-wrap gap-3 md:gap-3 min-w-max md:min-w-0 mx-auto">
            {MENU_KATEGORILER.map((kat, i) => {
              const aktif = aktifKat === i;
              return (
                <li key={kat.isim}>
                  <button
                    onClick={() => switchKat(i)}
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 10.5,
                      fontWeight: aktif ? 500 : 300,
                      letterSpacing: "0.24em",
                      textTransform: "uppercase",
                      color: aktif ? "#DFDDC6" : "#4D661B",
                      backgroundColor: aktif ? "#4D661B" : "transparent",
                      border: `1px solid ${
                        aktif ? "#4D661B" : "rgba(77,102,27,0.35)"
                      }`,
                      borderRadius: 999,
                      padding: "11px 20px",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      transition: "all 320ms cubic-bezier(0.22,1,0.36,1)",
                    }}
                    onMouseEnter={(e) => {
                      if (!aktif) {
                        e.currentTarget.style.borderColor = "#4D661B";
                        e.currentTarget.style.color = "#4D661B";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!aktif) {
                        e.currentTarget.style.borderColor =
                          "rgba(77,102,27,0.35)";
                        e.currentTarget.style.color = "#4D661B";
                      }
                    }}
                  >
                    {kat.isim}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* ── Sticky scroll-jacking konteyner ─────────────────────
           Outer #sticky-section dinamik yükseklikte (içeriğin
           scrollHeight'ı kadar). Inner #menu-card position:sticky
           — kart ekranın üstünde duruyor, sayfa scroll'u inner
           scrollTop'a bağlanıyor (Union mimarisi). */}
      <div
        id="sticky-section"
        style={{
          position: "relative",
          marginTop: "1rem",
          marginBottom: "1rem",
          height:
            sectionHeight === "auto"
              ? "calc(100svh - 160px)"
              : `${sectionHeight}px`,
        }}
      >
        <div
          className="mx-2 md:mx-10"
          id="menu-card"
          style={{
            position: "sticky",
            top: `${stickyTop + 96}px`, // navbar + tab bar (~80) + gap (16)
            backgroundColor: "#4D661B",
            borderRadius: "2rem",
            height: `calc(100svh - ${stickyTop + 128}px)`,
            minHeight: 480,
            overflow: "hidden",
            touchAction: "pan-y",
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.05) inset, 0 30px 60px -20px rgba(28,28,26,0.18)",
          }}
          onTouchStart={onSwipeTouchStart}
          onTouchEnd={onSwipeTouchEnd}
        >
          {/* Çıkan eski kategori */}
          {animating && (
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                animation: `${
                  dir === 1 ? "menuSlideOutLeft" : "menuSlideOutRight"
                } ${ANIM} both`,
                willChange: "transform, opacity",
              }}
            >
              <div
                id="menu-scroll-leaving"
                className="h-full overflow-y-auto hide-scrollbar"
              >
                <UrunListesi kategori={MENU_KATEGORILER[prevKat]} />
              </div>
            </div>
          )}

          {/* Giren yeni kategori */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              animation: animating
                ? `${
                    dir === 1
                      ? "menuSlideInFromRight"
                      : "menuSlideInFromLeft"
                  } ${ANIM} both`
                : undefined,
              willChange: animating ? "transform, opacity" : undefined,
            }}
            onAnimationEnd={() => setAnimating(false)}
          >
            <div
              id="menu-scroll-active"
              className="h-full overflow-y-auto hide-scrollbar"
            >
              <UrunListesi kategori={MENU_KATEGORILER[aktifKat]} />
            </div>
          </div>

          {/* Mobil swipe ipucu */}
          <div className="menu-swipe-hint">
            <span>←</span>
            <span>kaydır</span>
            <span>→</span>
          </div>
        </div>
      </div>

      {/* ── Sipariş Ver CTA ────────────────────────────────────── */}
      <section
        className="flex flex-col items-center text-center"
        style={{
          backgroundColor: "#DFDDC6",
          paddingTop: "clamp(5rem, 9vw, 7rem)",
          paddingBottom: "clamp(5rem, 9vw, 7rem)",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
        }}
      >
        <p
          className="mb-4"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 11,
            fontWeight: 300,
            letterSpacing: "0.45em",
            textTransform: "uppercase",
            color: "rgba(28,28,26,0.4)",
          }}
        >
          Hemen Deneyin
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            color: "#4D661B",
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            lineHeight: 1.1,
            fontWeight: 300,
            letterSpacing: "-0.005em",
          }}
        >
          Sofranıza{" "}
          <em style={{ color: "#8C1C2E", fontStyle: "italic", fontWeight: 400 }}>
            Taşıyalım
          </em>
        </h2>
        <p
          className="mt-4 mb-10 max-w-md"
          style={{
            fontFamily: "'Jost', sans-serif",
            color: "rgba(28,28,26,0.55)",
            fontSize: "0.9rem",
            lineHeight: 1.75,
            fontWeight: 300,
          }}
        >
          Antakya&apos;nın gerçek lezzetleri kapınıza kadar — Nilia mutfağından
          sofranıza, doğrudan üreticiden.
        </p>
        <a
          href={CONFIG.ctaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hover-cta inline-flex items-center gap-3"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 11,
            fontWeight: 400,
            letterSpacing: "0.26em",
            textTransform: "uppercase",
            padding: "16px 32px",
            backgroundColor: "#4D661B",
            color: "#DFDDC6",
            borderRadius: 999,
            textDecoration: "none",
            transition: "all 320ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <span>{CONFIG.ctaMetin}</span>
          <span className="cta-arrow" style={{ transition: "transform 320ms ease" }}>
            →
          </span>
        </a>
      </section>

      <Footer />

      {/* ── CSS ─────────────────────────────────────────────────── */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .hide-scrollbar::-webkit-scrollbar { display: none; }
            .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

            .hover-cta:hover { background-color: #3a4f15; transform: translateY(-1px); }
            .hover-cta:hover .cta-arrow { transform: translateX(4px); }

            .menu-swipe-hint {
              display: none;
              position: absolute;
              bottom: 14px;
              left: 50%;
              transform: translateX(-50%);
              align-items: center;
              gap: 6px;
              font-family: "Jost", sans-serif;
              font-size: 9px;
              letter-spacing: 0.3em;
              text-transform: uppercase;
              color: rgba(223, 221, 198, 0.45);
              pointer-events: none;
              white-space: nowrap;
            }
            @media (max-width: 767px) {
              .menu-swipe-hint { display: flex; }
            }

            @keyframes menuSlideInFromRight {
              0%   { transform: translateX(28%); opacity: 0; }
              100% { transform: translateX(0);   opacity: 1; }
            }
            @keyframes menuSlideOutLeft {
              0%   { transform: translateX(0);    opacity: 1; }
              100% { transform: translateX(-28%); opacity: 0; }
            }
            @keyframes menuSlideInFromLeft {
              0%   { transform: translateX(-28%); opacity: 0; }
              100% { transform: translateX(0);    opacity: 1; }
            }
            @keyframes menuSlideOutRight {
              0%   { transform: translateX(0);   opacity: 1; }
              100% { transform: translateX(28%); opacity: 0; }
            }

            @media (prefers-reduced-motion: reduce) {
              [style*="animation: menuSlide"] { animation: none !important; }
            }
          `,
        }}
      />
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={null}>
      <MenuPageInner />
    </Suspense>
  );
}
