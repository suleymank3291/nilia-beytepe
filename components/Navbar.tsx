"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CONFIG from "@/lib/config";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Anasayfada koyu hero var → başlangıçta beyaz metin OK.
  // Diğer sayfalar bej zemin → her zaman koyu metin görünümü.
  const lightBg = pathname !== "/";
  const dark = scrolled || lightBg;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          transition: "background 0.5s ease, box-shadow 0.5s ease",
          background: dark ? "rgba(223,221,198,0.97)" : "transparent",
          backdropFilter: dark ? "blur(12px)" : "none",
          boxShadow: dark ? "0 1px 0 rgba(28,28,26,0.06)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 40px",
            height: dark ? 64 : 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "height 0.5s ease",
          }}
        >
          {/* Sol linkler */}
          <nav style={{ display: "flex", gap: 40, alignItems: "center" }} className="hidden-mobile">
            {CONFIG.navLinks.slice(0, 2).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 10,
                  fontWeight: 300,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: dark ? "#1C1C1A" : "rgba(255,255,255,0.85)",
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.45")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                {l.baslik}
              </Link>
            ))}
          </nav>

          {/* Logo — merkez */}
          <Link
            href="/"
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Image
              src="/images/logo/logo.png"
              alt="Nilia Beytepe"
              width={80}
              height={80}
              style={{
                objectFit: "contain",
                width: 74,
                height: 74,
                transition: "filter 0.5s ease",
                filter: dark
                  ? "drop-shadow(0 2px 10px rgba(77,102,27,0.30))"
                  : "brightness(0) invert(1) drop-shadow(0 2px 10px rgba(77,102,27,0.30))",
              }}
              priority
            />
          </Link>

          {/* Sağ: linkler + CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 40 }} className="hidden-mobile">
            {CONFIG.navLinks.slice(2).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 10,
                  fontWeight: 300,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: dark ? "#1C1C1A" : "rgba(255,255,255,0.85)",
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.45")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                {l.baslik}
              </Link>
            ))}

            {/* Sipariş Ver */}
            <a
              href={CONFIG.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 10,
                fontWeight: 300,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                padding: "10px 22px",
                borderRadius: 999,
                textDecoration: "none",
                transition: "all 0.3s ease",
                border: dark ? "1px solid #4D661B" : "1px solid rgba(255,255,255,0.55)",
                color: dark ? "#4D661B" : "#ffffff",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                const t = e.currentTarget;
                t.style.background = "#4D661B";
                t.style.borderColor = "#4D661B";
                t.style.color = "#DFDDC6";
              }}
              onMouseLeave={(e) => {
                const t = e.currentTarget;
                t.style.background = "transparent";
                t.style.borderColor = dark ? "#4D661B" : "rgba(255,255,255,0.55)";
                t.style.color = dark ? "#4D661B" : "#ffffff";
              }}
            >
              {CONFIG.ctaMetin}
            </a>
          </div>

          {/* Hamburger — mobil */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menü"
            className="show-mobile"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 8,
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 22,
                  height: 1,
                  background: dark ? "#1C1C1A" : "#ffffff",
                  transition: "transform 0.3s, opacity 0.3s",
                  transformOrigin: "center",
                  transform:
                    open && i === 0
                      ? "translateY(6px) rotate(45deg)"
                      : open && i === 2
                        ? "translateY(-6px) rotate(-45deg)"
                        : "none",
                  opacity: open && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </header>

      {/* Mobil drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "#DFDDC6",
          zIndex: 49,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          transform: open ? "translateY(0)" : "translateY(-100%)",
          transition: "transform 0.5s cubic-bezier(0.76, 0, 0.24, 1)",
        }}
      >
        <Image
          src="/images/logo/logo.png"
          alt="Nilia Beytepe"
          width={64}
          height={64}
          style={{ objectFit: "contain", marginBottom: 8 }}
        />
        {CONFIG.navLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 32,
              fontWeight: 300,
              color: "#1C1C1A",
              textDecoration: "none",
              letterSpacing: "0.08em",
            }}
          >
            {l.baslik}
          </Link>
        ))}
        <a
          href={CONFIG.ctaLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          style={{
            marginTop: 16,
            fontFamily: "'Jost', sans-serif",
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            padding: "14px 32px",
            borderRadius: 999,
            border: "1px solid #4D661B",
            color: "#4D661B",
            textDecoration: "none",
          }}
        >
          {CONFIG.ctaMetin}
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
