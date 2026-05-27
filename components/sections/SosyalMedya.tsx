"use client";

import { useEffect, useRef, useState } from "react";

const CENTER_VW = 15;
const SIDE_VW   = 12;
const GAP_VW    = 0.8;

const VIDEOLAR = [
  {
    src:   "/videos/bir-gunum-bir-his-bir-marka.mp4",
    label: "Bir Günüm. Bir His. Bir Marka.",
  },
  {
    src:   "/videos/olcu-yok-gonul-var.mp4",
    label: "Ölçü yok, gönül var",
  },
  {
    src:   "/videos/biz-hazirlariz-siz-tadin-cikarın.mp4",
    label: "Biz hazırlarız, siz tadını çıkarın",
  },
  {
    src:   "/videos/gunes-kahkaha-renkli-yaz.mp4",
    label: "Güneş, kahkaha ve renkli bir yaz",
  },
  {
    src:   "/videos/zahter-kahvaltinin-yildizi.mp4",
    label: "Kahvaltının yıldızı: zahter",
  },
  {
    src:   "/videos/birlikte-gecirilen-her-an.mp4",
    label: "Birlikte geçirilen her an daha özel",
  },
  {
    src:   "/videos/nilia-saglikli-mola.mp4",
    label: "Nilia dokunuşuyla sağlıklı bir mola",
  },
  {
    src:   "/videos/aile-sofrasina-konuk.mp4",
    label: "Aile sofrasına konuk olun",
  },
  {
    src:   "/videos/sizin-favori-urun.mp4",
    label: "Sizin favori ürününüz nedir?",
  },
  {
    src:   "/videos/zeytinyaginin-kendini-anlattigi-an.mp4",
    label: "Zeytinyağının kendini anlattığı an",
  },
];

const INSTAGRAM = "https://www.instagram.com/nilia.beytepe";

// ── Yardımcı: sanal offset ───────────────────────────────
function virtualRel(realIdx: number, current: number, total: number): number {
  const cur = ((current % total) + total) % total;
  const offset = realIdx - cur;
  const norm = ((offset % total) + total) % total;
  return norm > total / 2 ? norm - total : norm;
}

function getTransform(i: number, current: number, total: number): string {
  const rel = virtualRel(i, current, total);
  const n = Math.abs(rel);
  const sign = Math.sign(rel);
  if (n === 0) return "translateX(-50%)";
  const offset = sign * (n * (SIDE_VW + GAP_VW) + (CENTER_VW - SIDE_VW) / 2);
  return `translateX(calc(-50% + ${offset}vw))`;
}

// ── Başlık bloğu ─────────────────────────────────────────
function Baslik() {
  return (
    <div style={{ textAlign: "center", marginBottom: 40 }}>
      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: 10, fontWeight: 300,
        letterSpacing: "0.45em", textTransform: "uppercase",
        color: "#4D661B", marginBottom: 14,
      }}>
        Sosyal Medya
      </p>
      <h2 style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: "clamp(2rem, 5vw, 4rem)",
        fontWeight: 300, color: "#1C1C1A",
        margin: "0 0 12px",
      }}>
        Bizi{" "}
        <em style={{ color: "#4D661B", fontStyle: "italic" }}>Takip Edin</em>
      </h2>
      <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 11, fontWeight: 300,
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "#4D661B", textDecoration: "none",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.55")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
      >
        @nilia.beytepe →
      </a>
    </div>
  );
}

// ── Mobil carousel ───────────────────────────────────────
function MobilCarousel() {
  const total = VIDEOLAR.length;
  const [idx, setIdx] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchStartX = useRef(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === idx) { v.currentTime = 0; v.play().catch(() => {}); }
      else { v.pause(); v.currentTime = 0; }
    });
  }, [idx]);

  const go = (dir: number) => {
    if (animating) return;
    setAnimating(true);
    setIdx((c) => (c + dir + total) % total);
    setTimeout(() => setAnimating(false), 400);
  };

  return (
    <div style={{ backgroundColor: "#DFDDC6" }}>
      <div style={{ padding: "48px 24px 24px" }}>
        <Baslik />
      </div>

      <div
        style={{ overflow: "hidden", touchAction: "pan-y" }}
        onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (diff > 40) go(1);
          else if (diff < -40) go(-1);
        }}
      >
        <div style={{
          display: "flex",
          transform: `translateX(calc(${-idx} * 100vw))`,
          transition: "transform 400ms cubic-bezier(0.4,0,0.2,1)",
        }}>
          {VIDEOLAR.map(({ src }, i) => (
            <div key={src} style={{
              width: "100vw", flexShrink: 0,
              display: "flex", justifyContent: "center", padding: "0 16px",
            }}>
              <div style={{
                height: "calc(100vh - 240px)",
                aspectRatio: "9/16",
                borderRadius: 20, overflow: "hidden",
              }}>
                <video
                  ref={(el) => { videoRefs.current[i] = el; }}
                  src={src} muted playsInline autoPlay={i === idx}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onEnded={() => { if (i === idx) go(1); }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alt yazı + nokta */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "20px 0" }}>
        <span style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: "0.62rem", fontWeight: 300,
          letterSpacing: "0.1em", textTransform: "uppercase",
          color: "rgba(28,28,26,0.55)",
        }}>
          {VIDEOLAR[idx].label}
        </span>
        <div style={{ display: "flex", gap: 8 }}>
          {VIDEOLAR.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{
              width: i === idx ? 24 : 8, height: 8,
              borderRadius: 4, border: "none", cursor: "pointer", padding: 0,
              backgroundColor: i === idx ? "#4D661B" : "rgba(77,102,27,0.25)",
              transition: "all 300ms ease",
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Desktop carousel ─────────────────────────────────────
function DesktopCarousel() {
  const total = VIDEOLAR.length;
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [current, setCurrent] = useState(Math.floor(total / 2));
  const dragStart = useRef(0);
  const isDragging = useRef(false);
  const LABEL_H = 32;

  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === current) { v.currentTime = 0; v.play().catch(() => {}); }
      else { v.pause(); v.currentTime = 0; }
    });
  }, [current]);

  const go = (dir: number) => setCurrent((c) => c + dir);

  return (
    <section style={{ backgroundColor: "#DFDDC6", overflow: "hidden", paddingTop: 80, paddingBottom: 80 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px 0" }}>
        <Baslik />
      </div>

      {/* Video alanı */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: `calc(${CENTER_VW * 16 / 9}vw + ${LABEL_H}px)`,
          userSelect: "none",
        }}
        onPointerDown={(e) => { isDragging.current = true; dragStart.current = e.clientX; }}
        onPointerUp={(e) => {
          if (!isDragging.current) return;
          isDragging.current = false;
          const diff = dragStart.current - e.clientX;
          if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1);
        }}
      >
        {VIDEOLAR.map(({ src, label }, i) => {
          const rel = virtualRel(i, current, total);
          const isCenter = rel === 0;
          const absRel = Math.abs(rel);
          const isBuffer = absRel === 4;
          const visible = absRel <= 3;

          return (
            <div
              key={src}
              style={{
                position: "absolute",
                left: "50%",
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                width: isCenter ? `${CENTER_VW}vw` : `${SIDE_VW}vw`,
                transform: getTransform(i, current, total),
                transition: isBuffer
                  ? "none"
                  : "transform 500ms cubic-bezier(0.4,0,0.2,1), opacity 400ms ease, width 400ms ease",
                opacity: isBuffer ? 0 : visible ? (isCenter ? 1 : absRel === 1 ? 0.72 : 0.4) : 0,
                pointerEvents: visible ? "auto" : "none",
                cursor: isCenter ? "default" : "pointer",
              }}
              onClick={() => !isCenter && setCurrent(i)}
            >
              <div style={{
                width: "100%",
                aspectRatio: "9/16",
                borderRadius: 14, overflow: "hidden",
                boxShadow: isCenter
                  ? "0 20px 52px rgba(77,102,27,0.28)"
                  : "0 4px 16px rgba(0,0,0,0.08)",
                transition: "box-shadow 400ms ease",
              }}>
                <video
                  ref={(el) => { videoRefs.current[i] = el; }}
                  src={src} muted playsInline autoPlay={isCenter}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onEnded={() => { if (isCenter) go(1); }}
                />
              </div>

              {/* Açıklama — video dosya ismi */}
              <span style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: isCenter ? "0.62rem" : "0.55rem",
                fontWeight: 300,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(28,28,26,0.6)",
                opacity: isCenter ? 1 : 0.4,
                textAlign: "center",
                whiteSpace: "nowrap",
                lineHeight: `${LABEL_H}px`,
                transition: "opacity 400ms ease",
              }}>
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Dot gösterge */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
        {VIDEOLAR.map((_, i) => {
          const activeDot = ((current % total) + total) % total;
          return (
            <button key={i}
              onClick={() => setCurrent((c) => c + virtualRel(i, c, total))}
              style={{
                width: i === activeDot ? 24 : 8, height: 8,
                borderRadius: 4, border: "none", cursor: "pointer", padding: 0,
                backgroundColor: i === activeDot ? "#4D661B" : "rgba(77,102,27,0.22)",
                transition: "all 300ms ease",
              }}
            />
          );
        })}
      </div>
    </section>
  );
}

// ── Export ───────────────────────────────────────────────
export default function SosyalMedya() {
  return (
    <>
      <div className="md:hidden"><MobilCarousel /></div>
      <div className="hidden md:block"><DesktopCarousel /></div>
    </>
  );
}
