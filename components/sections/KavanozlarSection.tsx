"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── 6 SVG kavanoz — arka plana tam yayılmış, düz ─────────────
const KAVANOZLAR = [
  {
    src: "/images/kavanozlar/bal.svg",
    size: "clamp(180px,17vw,260px)",
    top: "9%", left: "10%",
    floatY: 45, floatDur: 3.2,
  },
  {
    src: "/images/kavanozlar/reçel.svg",
    size: "clamp(160px,15vw,235px)",
    top: "2%", left: "36%",
    floatY: 40, floatDur: 2.8,
  },
  {
    src: "/images/kavanozlar/salça.svg",
    size: "clamp(170px,16vw,248px)",
    top: "10%", right: "9%",
    floatY: 50, floatDur: 3.6,
  },
  {
    src: "/images/kavanozlar/tahin.svg",
    size: "clamp(162px,15vw,238px)",
    bottom: "7%", left: "11%",
    floatY: 42, floatDur: 2.6,
  },
  {
    src: "/images/kavanozlar/turşu.svg",
    size: "clamp(175px,16vw,252px)",
    bottom: "3%", left: "46%",
    floatY: 38, floatDur: 3.0,
  },
  {
    src: "/images/kavanozlar/zeytin.svg",
    size: "clamp(168px,16vw,244px)",
    bottom: "8%", right: "9%",
    floatY: 48, floatDur: 3.8,
  },
];

type KavDef = (typeof KAVANOZLAR)[number];

function posStyle(k: KavDef): React.CSSProperties {
  const s: React.CSSProperties = {};
  if ("top" in k && k.top !== undefined) s.top = k.top;
  if ("bottom" in k && k.bottom !== undefined) s.bottom = k.bottom;
  if ("left" in k && k.left !== undefined) s.left = k.left;
  if ("right" in k && k.right !== undefined) s.right = k.right;
  return s;
}

export default function KavanozlarSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRefs.current.filter(Boolean),
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1, y: 0,
          duration: 1, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 70%" },
          onComplete() {
            // Giriş bittikten sonra her kavanoz bağımsız float eder
            imgRefs.current.filter(Boolean).forEach((imgEl, i) => {
              if (!imgEl) return;
              const { floatY, floatDur } = KAVANOZLAR[i];
              gsap.to(imgEl, {
                y: -floatY,
                duration: floatDur,
                ease: "sine.inOut",
                yoyo: true,
                repeat: -1,
              });
            });
          },
        }
      );
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.querySelectorAll(".kv-item"),
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1, y: 0,
            duration: 0.85, stagger: 0.12, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 58%" },
          }
        );
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        minHeight: "100svh",
        backgroundColor: "#DFDDC6",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* ── Arka plan kavanozları — düz, tüm alana yayılmış ── */}
      {KAVANOZLAR.map((k, i) => (
        <div
          key={k.src}
          ref={(el) => { imgRefs.current[i] = el; }}
          style={{
            position: "absolute",
            ...posStyle(k),
            width: k.size,
            opacity: 0.38,
            zIndex: 0,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={k.src}
            alt=""
            style={{ width: "100%", height: "auto", display: "block", filter: "drop-shadow(0 14px 28px rgba(28,28,26,0.26))" }}
          />
        </div>
      ))}

      {/* ── Merkez okunabilirlik vignette ───────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 50% 55% at 50% 50%, rgba(223,221,198,0.90) 0%, rgba(223,221,198,0.55) 50%, transparent 76%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* ── Merkez metin ────────────────────────────────────── */}
      <div
        ref={textRef}
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "80px 32px",
          maxWidth: 520,
        }}
      >
        {/* Büyük italik başlık — her kelime ayrı satır */}
        <h2
          className="kv-item"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(3rem, 7vw, 6rem)",
            fontWeight: 700,
            fontStyle: "italic",
            color: "#4D661B",
            lineHeight: 1.1,
            marginBottom: 28,
          }}
        >
          Katkısız
          <br />
          Doğal
          <br />
          Gerçek
        </h2>

        {/* Alt açıklama — Jost spaced-caps */}
        <p
          className="kv-item"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            fontWeight: 300,
            letterSpacing: "0.42em",
            textTransform: "uppercase",
            color: "rgba(28,28,26,0.5)",
          }}
        >
          Hatay&apos;ın lezzetleri kavanozda
        </p>
      </div>
    </section>
  );
}
