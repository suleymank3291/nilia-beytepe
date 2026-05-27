"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Film şeridindeki tüm resimler — catering/catering klasöründen
const FILM = [
  "/images/catering/2025-11-17_DRJroM2jTkK-1.jpg",
  "/images/catering/2025-11-17_DRJroM2jTkK-2.jpg",
  "/images/catering/2025-11-17_DRJroM2jTkK-3.jpg",
  "/images/catering/2025-11-17_DRJroM2jTkK-4.jpg",
  "/images/catering/2025-11-17_DRJroM2jTkK-5.jpg",
  "/images/catering/2025-11-17_DRJroM2jTkK-6.jpg",
  "/images/catering/2025-11-17_DRJroM2jTkK-7.jpg",
  "/images/catering/2025-11-17_DRJroM2jTkK-8.jpg",
  "/images/catering/2026-01-22_DTzmJXrjfg6-1.jpg",
];

// Sonsuz döngü için 3 kat çoğalt
const STRIP = [...FILM, ...FILM, ...FILM];

const CARD_W = 320;   // px — her kart genişliği
const CARD_H = 500;   // px — her kart yüksekliği
const GAP    = 12;    // px — kartlar arası boşluk
const STEP   = CARD_W + GAP;
const SINGLE_W = FILM.length * STEP; // bir set genişliği

export default function CateringSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const stripRef    = useRef<HTMLDivElement>(null);
  const textRef     = useRef<HTMLDivElement>(null);
  const tweenRef    = useRef<gsap.core.Tween | null>(null);

  // ── Sonsuz yatay kaydırma ──────────────────────────────
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    // Başlangıç konumu: ortadaki set (set 1 başı)
    gsap.set(strip, { x: -SINGLE_W });

    tweenRef.current = gsap.to(strip, {
      x: `-=${SINGLE_W}`,
      duration: 28,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x: string) => {
          return ((parseFloat(x) % SINGLE_W) - SINGLE_W).toString();
        }),
      },
    });

    return () => { tweenRef.current?.kill(); };
  }, []);

  // ── Scroll reveal ──────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current?.querySelectorAll(".ct-item") ?? [],
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1, y: 0,
          duration: 0.9, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        background: "#DFDDC6",
        overflow: "visible",
        height: `${CARD_H + 160}px`,
        minHeight: 660,
      }}
    >
      {/* ── Arka plan film şeridi ──────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <div
          ref={stripRef}
          style={{
            display: "flex",
            gap: GAP,
            willChange: "transform",
            flexShrink: 0,
          }}
        >
          {STRIP.map((src, i) => (
            <div
              key={i}
              style={{
                width: CARD_W,
                height: CARD_H,
                flexShrink: 0,
                borderRadius: 14,
                overflow: "hidden",
                position: "relative",
              }}
            >
              <Image
                src={src}
                alt="Nilia catering"
                fill
                style={{ objectFit: "cover" }}
                sizes="320px"
                priority={i < 9}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── Sol yeşil gölge (Taşma yapar) ───────────────────── */}
      <div
        style={{
          position: "absolute",
          top: -200,
          bottom: -200,
          left: 0,
          right: 0,
          background:
            "radial-gradient(ellipse 550px 42% at 160px 50%, #7A8957 0%, #7A8957 35%, rgba(122,137,87,0.7) 70%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Metin alanı */}
      <div
        ref={textRef}
        style={{
          position: "absolute",
          top: 0, left: 0, bottom: 0,
          width: "44%",
          maxWidth: 480,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 56px",
          pointerEvents: "auto",
          zIndex: 2,
        }}
      >
        {/* Üst etiket */}
        <p
          className="ct-item"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10, fontWeight: 300,
            letterSpacing: "0.42em",
            textTransform: "uppercase",
            color: "rgba(223,221,198,0.45)",
            marginBottom: 18,
          }}
        >
          Etkinlik & Davet
        </p>

        {/* Başlık */}
        <h2
          className="ct-item"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(38px, 4.4vw, 62px)",
            fontWeight: 300,
            color: "#DFDDC6",
            lineHeight: 1.1,
            margin: "0 0 20px",
          }}
        >
          Gelenekten gelen lezzet,{" "}
          <em style={{ color: "#C8908A", fontStyle: "italic" }}>
            davetinizde
          </em>
        </h2>

        {/* Ayırıcı */}
        <div
          className="ct-item"
          style={{ width: 36, height: 1, background: "rgba(223,221,198,0.25)", marginBottom: 20 }}
        />

        {/* Açıklama */}
        <p
          className="ct-item"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 16, fontWeight: 400,
            color: "rgba(223,221,198,0.62)",
            lineHeight: 1.7,
            maxWidth: 380,
            marginBottom: 32,
          }}
        >
          Doğum günü, nişan, kurumsal toplantı veya özel buluşma — Nilia'nın
          Antakya lezzetlerini modern sunumla masanıza taşıyoruz.
        </p>

        {/* Özellikler */}
        <ul
          className="ct-item"
          style={{
            listStyle: "none", padding: 0, margin: "0 0 36px",
            display: "flex", flexDirection: "column", gap: 10,
          }}
        >
          {[
            "Kurumsal & özel davetler",
            "Modern sunum, yöresel lezzet",
            "Menü kişiselleştirme imkânı",
          ].map((m) => (
            <li key={m} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{
                width: 5, height: 5, borderRadius: "50%",
                background: "#C8908A", flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 13, fontWeight: 300,
                letterSpacing: "0.06em",
                color: "rgba(223,221,198,0.7)",
              }}>
                {m}
              </span>
            </li>
          ))}
        </ul>

        {/* Rezervasyon butonu */}
        <div className="ct-item" style={{ display: "flex" }}>
          <a
            href="https://wa.me/905550000000?text=Merhaba%2C%20catering%20hizmeti%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "'Jost', sans-serif",
              fontSize: 10, fontWeight: 300,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              textDecoration: "none",
              color: "#4D661B",
              background: "#DFDDC6",
              padding: "13px 26px",
              borderRadius: 8,
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#C8908A";
              e.currentTarget.style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#DFDDC6";
              e.currentTarget.style.color = "#4D661B";
            }}
          >
            Rezervasyon Yap
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .ct-mobile-stack {
            position: relative !important;
            width: 100% !important;
            padding: 60px 24px !important;
            background: #7A8957 !important;
          }
        }
      `}</style>
    </section>
  );
}
