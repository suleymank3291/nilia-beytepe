"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import CONFIG from "@/lib/config";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tag = el.querySelector<HTMLElement>(".hero-tag");
    const line1 = el.querySelector<HTMLElement>(".hero-l1");
    const line2 = el.querySelector<HTMLElement>(".hero-l2");
    const sub = el.querySelector<HTMLElement>(".hero-sub");
    const btn = el.querySelector<HTMLElement>(".hero-btn");
    const scroll = el.querySelector<HTMLElement>(".hero-scroll");

    gsap.set([tag, line1, line2, sub, btn, scroll], { autoAlpha: 0 });
    gsap.set([line1, line2], { y: 48 });
    gsap.set([tag, sub], { y: 18 });
    gsap.set(btn, { scale: 0.82 });
    gsap.set(scroll, { y: 12 });

    const tl = gsap.timeline({ delay: 0.15 });

    tl.to(tag, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" })
      .to(line1, { autoAlpha: 1, y: 0, duration: 1.05, ease: "power3.out" }, "-=0.5")
      .to(line2, { autoAlpha: 1, y: 0, duration: 1.05, ease: "power3.out" }, "-=0.75")
      .to(sub, { autoAlpha: 0.7, y: 0, duration: 0.85, ease: "power2.out" }, "-=0.6")
      .to(btn, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "back.out(1.6)" }, "-=0.45")
      .to(scroll, { autoAlpha: 0.45, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.3");

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        width: "100%",
        height: "100svh",
        minHeight: 640,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* BG fotoğraf */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${CONFIG.hero.gorsel})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Overlay — gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(170deg, rgba(28,28,26,0.52) 0%, rgba(28,28,26,0.38) 45%, rgba(28,28,26,0.68) 100%)",
        }}
      />

      {/* İçerik */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "0 24px",
          maxWidth: 860,
        }}
      >
        {/* Üst etiket */}
        <p
          className="hero-tag"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            fontWeight: 200,
            letterSpacing: "0.45em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.65)",
            marginBottom: 28,
          }}
        >
          {CONFIG.hero.ust}
        </p>

        {/* Ana başlık — 2 satır ayrı */}
        <h1 style={{ margin: 0, padding: 0, lineHeight: 1 }}>
          <span
            className="hero-l1"
            style={{
              display: "block",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(64px, 10vw, 120px)",
              fontWeight: 300,
              color: "#ffffff",
              lineHeight: 1.0,
              letterSpacing: "0.02em",
            }}
          >
            Antakya&apos;nın
          </span>
          <span
            className="hero-l2"
            style={{
              display: "block",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(64px, 10vw, 120px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "#C8908A",
              lineHeight: 1.05,
              letterSpacing: "0.02em",
            }}
          >
            ruhu sofranda
          </span>
        </h1>

        {/* Alt metin */}
        <p
          className="hero-sub"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(14px, 1.5vw, 17px)",
            fontWeight: 400,
            color: "rgba(255,255,255,0.7)",
            marginTop: 28,
            letterSpacing: "0.01em",
            lineHeight: 1.6,
          }}
        >
          {CONFIG.hero.altMetin}
        </p>
      </div>

      {/* Yuvarlak buton — alt merkez */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
        }}
      >
        <Link
          href={CONFIG.hero.butonLink}
          className="hero-btn"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 108,
            height: 108,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.45)",
            color: "#ffffff",
            textDecoration: "none",
            fontFamily: "'Jost', sans-serif",
            fontSize: 9,
            fontWeight: 300,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            position: "relative",
            overflow: "hidden",
            transition: "border-color 0.35s",
          }}
          onMouseEnter={(e) => {
            const fill = e.currentTarget.querySelector<HTMLSpanElement>(".btn-fill");
            const txt = e.currentTarget.querySelector<HTMLSpanElement>(".btn-txt");
            if (fill) { fill.style.transform = "scale(1)"; }
            if (txt) { txt.style.color = "#1C1C1A"; }
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.9)";
          }}
          onMouseLeave={(e) => {
            const fill = e.currentTarget.querySelector<HTMLSpanElement>(".btn-fill");
            const txt = e.currentTarget.querySelector<HTMLSpanElement>(".btn-txt");
            if (fill) { fill.style.transform = "scale(0)"; }
            if (txt) { txt.style.color = "#ffffff"; }
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.45)";
          }}
        >
          <span
            className="btn-fill"
            style={{
              position: "absolute",
              inset: 0,
              background: "#ffffff",
              borderRadius: "50%",
              transform: "scale(0)",
              transition: "transform 0.45s cubic-bezier(0.76, 0, 0.24, 1)",
            }}
          />
          <span
            className="btn-txt"
            style={{
              position: "relative",
              zIndex: 1,
              transition: "color 0.3s",
              color: "#ffffff",
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            {CONFIG.hero.buton}
          </span>
        </Link>
      </div>

      {/* Scroll indicator — sağ alt */}
      <div
        className="hero-scroll"
        style={{
          position: "absolute",
          bottom: 44,
          right: 40,
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 8,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
            writingMode: "vertical-rl",
          }}
        >
          scroll
        </span>
        <span
          style={{
            display: "block",
            width: 1,
            height: 40,
            background: "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)",
          }}
        />
      </div>
    </section>
  );
}
