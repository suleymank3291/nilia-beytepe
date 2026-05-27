"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CONFIG from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

export default function Karsilama() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Fotoğraf — soldan giriş
      gsap.fromTo(
        ".k-photo",
        { autoAlpha: 0, x: -52, scale: 0.97 },
        {
          autoAlpha: 1,
          x: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 72%",
          },
        }
      );

      // Metin — stagger
      gsap.fromTo(
        ".k-item",
        { autoAlpha: 0, y: 32 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 68%",
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      style={{
        background: "#ffffff",
        padding: "60px 0 80px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 40px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
        className="karsilama-grid"
      >
        {/* Sol — fotoğraf */}
        <div
          className="k-photo"
          style={{
            position: "relative",
            width: "80%",
            margin: "0 auto",
            borderRadius: 20,
            overflow: "hidden",
            aspectRatio: "3/4",
            boxShadow: "0 24px 64px rgba(28,28,26,0.1)",
          }}
        >
          <Image
            src={CONFIG.karsilama.gorsel}
            alt="Nilia Beytepe"
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Sağ — metin */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {/* Üst etiket */}
          <p
            className="k-item"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 10,
              fontWeight: 300,
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "#4D661B",
              marginBottom: 24,
            }}
          >
            {CONFIG.karsilama.ust}
          </p>

          {/* Başlık */}
          <h2 className="k-item" style={{ margin: 0, marginBottom: 28 }}>
            <span
              style={{
                display: "block",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(38px, 4.5vw, 60px)",
                fontWeight: 300,
                color: "#1C1C1A",
                lineHeight: 1.1,
              }}
            >
              Geçmişin sıcaklığı,
            </span>
            <span
              style={{
                display: "block",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(38px, 4.5vw, 60px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "#8C1C2E",
                lineHeight: 1.1,
              }}
            >
              bugünün zarafeti
            </span>
          </h2>

          {/* Çizgi */}
          <div
            className="k-item"
            style={{ width: 40, height: 1, background: "#C8C0B4", marginBottom: 28 }}
          />

          {/* Açıklama */}
          <p
            className="k-item"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16,
              fontWeight: 400,
              color: "rgba(28,28,26,0.65)",
              lineHeight: 1.75,
              maxWidth: 420,
              marginBottom: 44,
            }}
          >
            {CONFIG.karsilama.metin}
          </p>

          {/* İstatistikler */}
          <div
            className="k-item"
            style={{
              display: "flex",
              gap: 0,
              borderTop: "1px solid #C8C0B4",
              paddingTop: 32,
            }}
          >
            {[
              { sayi: "81+", etiket: "Ürün & Lezzet" },
              { sayi: "5", etiket: "Uluslararası Ödül" },
              { sayi: "2", etiket: "Kurucu Ortak" },
            ].map((s, i) => (
              <div
                key={s.etiket}
                style={{
                  flex: 1,
                  paddingRight: 24,
                  borderRight: i < 2 ? "1px solid #C8C0B4" : "none",
                  paddingLeft: i > 0 ? 24 : 0,
                }}
              >
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 40,
                    fontWeight: 300,
                    color: "#4D661B",
                    lineHeight: 1,
                    marginBottom: 6,
                  }}
                >
                  {s.sayi}
                </p>
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 9,
                    fontWeight: 300,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "rgba(28,28,26,0.45)",
                  }}
                >
                  {s.etiket}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .karsilama-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
            padding: 0 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
