"use client";

import Link from "next/link";
import Image from "next/image";
import CONFIG from "@/lib/config";

export default function Footer() {
  return (
    <footer style={{ background: "#1C1C1A", color: "#DFDDC6" }}>
      {/* ── Ana içerik ───────────────────────────────────── */}
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "80px 40px 48px",
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr",
          gap: 64,
        }}
        className="footer-grid"
      >
        {/* Kolon 1 — Logo + açıklama */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Link href="/" style={{ display: "inline-flex" }}>
            <Image
              src="/images/logo/logo.png"
              alt="Nilia Beytepe"
              width={60}
              height={60}
              style={{
                objectFit: "contain",
                filter: "brightness(0) invert(1)",
                opacity: 0.9,
              }}
            />
          </Link>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14,
              fontWeight: 400,
              lineHeight: 1.7,
              color: "rgba(223,221,198,0.45)",
              maxWidth: 280,
            }}
          >
            Hatay mutfağının köklü lezzetleri,
            modern bir yorumla Ankara&apos;da.
            Üreticiden sofranıza.
          </p>

          <a
            href={CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 9,
              fontWeight: 300,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#C8908A",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginTop: 4,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            @nilia.beytepe
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1 9L9 1M9 1H3M9 1V7" stroke="#C8908A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Kolon 2 — Sayfalar */}
        <div>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 9,
              fontWeight: 300,
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "rgba(223,221,198,0.28)",
              marginBottom: 24,
            }}
          >
            Sayfalar
          </p>
          <nav style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {CONFIG.footer.sayfalar.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 13,
                  fontWeight: 300,
                  letterSpacing: "0.06em",
                  color: "rgba(223,221,198,0.65)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#DFDDC6")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(223,221,198,0.65)")}
              >
                {s.baslik}
              </Link>
            ))}
          </nav>
        </div>

        {/* Kolon 3 — İletişim */}
        <div>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 9,
              fontWeight: 300,
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "rgba(223,221,198,0.28)",
              marginBottom: 24,
            }}
          >
            İletişim
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <a
              href={`tel:${CONFIG.telefon}`}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 400,
                color: "rgba(223,221,198,0.65)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#DFDDC6")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(223,221,198,0.65)")}
            >
              {CONFIG.telefon}
            </a>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 400,
                color: "rgba(223,221,198,0.45)",
                lineHeight: 1.6,
              }}
            >
              {CONFIG.adres}
            </p>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 400,
                color: "rgba(223,221,198,0.45)",
              }}
            >
              {CONFIG.saat}
            </p>

            <a
              href={CONFIG.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 9,
                fontWeight: 300,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#C8908A",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginTop: 4,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Yol tarifi al
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 1H3M9 1V7" stroke="#C8908A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* ── Alt şerit ────────────────────────────────────── */}
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "24px 40px",
          borderTop: "1px solid rgba(223,221,198,0.07)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
        className="footer-bottom"
      >
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 9,
            fontWeight: 300,
            letterSpacing: "0.15em",
            color: "rgba(223,221,198,0.22)",
          }}
        >
          {CONFIG.footer.yasal}
        </p>

        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 9,
            fontWeight: 300,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(223,221,198,0.18)",
          }}
        >
          Locally from Antioch
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
            padding: 60px 24px 40px !important;
          }
          .footer-bottom {
            padding: 20px 24px !important;
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </footer>
  );
}
