"use client";

import { useRef, useEffect } from "react";
import CONFIG from "@/lib/config";
import gsap from "gsap";

function StarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="#f4b400">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function Avatar({ isim }: { isim: string }) {
  const initials = isim
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const colors = ["#7A8957", "#1a73e8", "#0f9d58", "#e64a19", "#9c27b0", "#00897b"];
  const color = colors[isim.charCodeAt(0) % colors.length];
  return (
    <div
      style={{
        width: 36, height: 36,
        borderRadius: "50%",
        backgroundColor: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontFamily: "'Jost', sans-serif",
        fontSize: 12, fontWeight: 600,
        color: "#ffffff",
        letterSpacing: "0.04em",
      }}
    >
      {initials}
    </div>
  );
}

function YorumKarti({ yorum }: { yorum: (typeof CONFIG.yorumlar)[number] }) {
  return (
    <div
      style={{
        width: 300,
        flexShrink: 0,
        backgroundColor: "#ffffff",
        borderRadius: 18,
        padding: "20px 22px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        border: "1px solid rgba(77,102,27,0.07)",
        boxShadow: "0 2px 12px rgba(28,28,26,0.04)",
      }}
    >
      {/* Üst: avatar + isim + google icon */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar isim={yorum.isim} />
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 13, fontWeight: 400,
            color: "#1C1C1A",
          }}>
            {yorum.isim}
          </p>
        </div>
        <GoogleIcon />
      </div>

      {/* Yıldızlar */}
      <div style={{ display: "flex", gap: 2 }}>
        {Array.from({ length: yorum.yildiz }).map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>

      {/* Metin */}
      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 13.5, fontWeight: 400,
        lineHeight: 1.65,
        color: "rgba(28,28,26,0.68)",
        display: "-webkit-box",
        WebkitLineClamp: 4,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      }}>
        {yorum.metin}
      </p>
    </div>
  );
}

// 3 kopya → güvenli buffer, SINGLE_W = 1 kopyanın px genişliği
const CARD_W   = 300;
const GAP      = 16;
const COPIES   = [...CONFIG.yorumlar, ...CONFIG.yorumlar, ...CONFIG.yorumlar];
const COPIES_R = [...COPIES].reverse();
// Bir set: 6 kart × (300 + 16) − son gap = 6*300 + 5*16 = 1880 px
// GSAP yine de scrollWidth'ten ölçer; sabit değer yeterince yakın
const SINGLE_W = CONFIG.yorumlar.length * (CARD_W + GAP);

export default function MusteriYorumlari() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    if (!r1 || !r2) return;

    // Gerçek genişliği DOM'dan ölç
    const w = r1.scrollWidth / 3;

    // Satır 1 — sola kayar (CateringSection ile aynı yaklaşım)
    gsap.set(r1, { x: -w });
    const t1 = gsap.to(r1, {
      x: `-=${w}`,
      duration: 32,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x: string) =>
          ((parseFloat(x) % w) - w).toString()
        ),
      },
    });

    // Satır 2 — sağa kayar (ters yön)
    gsap.set(r2, { x: -w });
    const t2 = gsap.to(r2, {
      x: `+=${w}`,
      duration: 38,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x: string) => {
          const v = parseFloat(x) % w;
          return (v > 0 ? v - w : v).toString();
        }),
      },
    });

    return () => { t1.kill(); t2.kill(); };
  }, []);

  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        paddingTop: 96,
        paddingBottom: 96,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Başlık */}
      <div style={{ textAlign: "center", marginBottom: 64, padding: "0 24px" }}>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 10, fontWeight: 300,
          letterSpacing: "0.45em",
          textTransform: "uppercase",
          color: "#4D661B",
          marginBottom: 14,
        }}>
          Google Yorumları
        </p>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(2rem, 5vw, 4rem)",
          fontWeight: 300,
          color: "#1C1C1A",
          margin: "0 0 12px",
        }}>
          Misafirlerimizin{" "}
          <em style={{ color: "#4D661B", fontStyle: "italic" }}>Deneyimleri</em>
        </h2>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <GoogleIcon />
          <span style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.75rem", fontWeight: 300,
            color: "rgba(28,28,26,0.45)",
            letterSpacing: "0.05em",
          }}>
            Google Yorumları
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 2, marginLeft: 6 }}>
            {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} />)}
          </span>
        </div>
      </div>

      {/* Satır 1 — sola kayar */}
      <div style={{ marginBottom: 16, overflow: "hidden" }}>
        <div
          ref={row1Ref}
          style={{ display: "flex", gap: GAP, willChange: "transform", flexShrink: 0 }}
        >
          {COPIES.map((y, i) => (
            <YorumKarti key={i} yorum={y} />
          ))}
        </div>
      </div>

      {/* Satır 2 — sağa kayar */}
      <div style={{ overflow: "hidden" }}>
        <div
          ref={row2Ref}
          style={{ display: "flex", gap: GAP, willChange: "transform", flexShrink: 0 }}
        >
          {COPIES_R.map((y, i) => (
            <YorumKarti key={i} yorum={y} />
          ))}
        </div>
      </div>

      {/* Kenar soluklaştırma */}
      <div style={{
        pointerEvents: "none",
        position: "absolute",
        top: 0, bottom: 0, left: 0,
        width: 96, zIndex: 10,
        background: "linear-gradient(to right, #ffffff, transparent)",
      }} />
      <div style={{
        pointerEvents: "none",
        position: "absolute",
        top: 0, bottom: 0, right: 0,
        width: 96, zIndex: 10,
        background: "linear-gradient(to left, #ffffff, transparent)",
      }} />

      {/* CTA */}
      <div style={{
        marginTop: 72,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 24px",
      }}>
        <h3 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(1.5rem, 4vw, 3rem)",
          fontWeight: 300,
          color: "#1C1C1A",
          textAlign: "center",
          marginBottom: 8,
        }}>
          Deneyiminizi{" "}
          <em style={{ color: "#4D661B", fontStyle: "italic" }}>paylaşın</em>
        </h3>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 13, fontWeight: 300,
          color: "rgba(28,28,26,0.45)",
          letterSpacing: "0.06em",
          marginBottom: 28,
          textAlign: "center",
        }}>
          Görüşleriniz bizim için çok değerli
        </p>
        <a
          href={CONFIG.googleMaps}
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
            color: "#DFDDC6",
            backgroundColor: "#7A8957",
            padding: "14px 32px",
            borderRadius: 8,
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#C8908A";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#7A8957";
          }}
        >
          <GoogleIcon />
          Google&apos;da Yorum Yaz
        </a>
      </div>
    </section>
  );
}
