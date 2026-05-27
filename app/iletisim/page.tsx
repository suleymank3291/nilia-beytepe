import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CONFIG from "@/lib/config";

// ── İletişim bilgisi satırı ───────────────────────────────
function BilgiSatiri({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: 9, fontWeight: 300,
        letterSpacing: "0.45em", textTransform: "uppercase",
        color: "rgba(223,221,198,0.4)",
        marginBottom: 6,
      }}>
        {label}
      </p>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 15, fontWeight: 400,
        color: "#DFDDC6",
        lineHeight: 1.55,
      }}>
        {children}
      </div>
    </div>
  );
}

// ── Embed harita (CONFIG.haritaEmbedSrc) ──────────────────
function HaritaEmbed() {
  return (
    <div style={{
      borderRadius: 24,
      overflow: "hidden",
      minHeight: 320,
      height: "100%",
      position: "relative",
      backgroundColor: "#C8C0B4",
    }}>
      <iframe
        src={CONFIG.haritaEmbedSrc}
        title="Nilia Beytepe — Harita"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        style={{
          width: "100%",
          height: "100%",
          minHeight: 320,
          border: 0,
          display: "block",
          filter: "saturate(0.85) contrast(0.95)",
        }}
        allowFullScreen
      />
      {/* Üst köşede "Google Maps'te aç" mini link */}
      <a
        href={CONFIG.googleMaps}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "absolute",
          top: 14, right: 14,
          fontFamily: "'Jost', sans-serif",
          fontSize: 10, fontWeight: 400,
          letterSpacing: "0.25em", textTransform: "uppercase",
          color: "#1C1C1A", textDecoration: "none",
          background: "rgba(247,244,239,0.95)",
          backdropFilter: "blur(6px)",
          padding: "8px 14px", borderRadius: 999,
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        Yol Tarifi Al →
      </a>
    </div>
  );
}

import React from "react";

export default function IletisimPage() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100svh", backgroundColor: "#DFDDC6", paddingTop: 80 }}>
        <div style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "80px 24px 100px",
        }}>
          {/* Başlık */}
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10, fontWeight: 300,
            letterSpacing: "0.45em", textTransform: "uppercase",
            color: "#4D661B", marginBottom: 16,
          }}>
            Bize Ulaşın
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            color: "#1C1C1A",
            fontSize: "clamp(2.5rem, 7vw, 5rem)",
            fontWeight: 300, marginBottom: 56,
            lineHeight: 1.05,
          }}>
            İletişim
          </h1>

          {/* Grid: bilgiler + harita */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
            alignItems: "stretch",
          }}>
            {/* Sol kart — yeşil */}
            <div style={{
              backgroundColor: "#7A8957",
              borderRadius: 24,
              padding: "40px 36px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 32,
            }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                <BilgiSatiri label="Adres">
                  {CONFIG.adres}
                </BilgiSatiri>
                <BilgiSatiri label="Çalışma Saatleri">
                  {CONFIG.saat}
                </BilgiSatiri>
                <BilgiSatiri label="Telefon">
                  <a href={`tel:${CONFIG.telefon}`} style={{ color: "#DFDDC6", textDecoration: "none" }}>
                    {CONFIG.telefon}
                  </a>
                </BilgiSatiri>
                <BilgiSatiri label="Instagram">
                  <a
                    href={CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#DFDDC6", textDecoration: "none" }}
                  >
                    @nilia.beytepe
                  </a>
                </BilgiSatiri>
              </div>

              {/* Aksiyonlar */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Birincil: Sipariş + Rezervasyon */}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a
                    href={CONFIG.ctaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 10, fontWeight: 400,
                      letterSpacing: "0.28em", textTransform: "uppercase",
                      textDecoration: "none",
                      color: "#4D661B",
                      backgroundColor: "#DFDDC6",
                      padding: "13px 24px",
                      borderRadius: 999,
                    }}
                  >
                    {CONFIG.ctaMetin}
                  </a>
                  <a
                    href={CONFIG.rezervasyonLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 10, fontWeight: 400,
                      letterSpacing: "0.28em", textTransform: "uppercase",
                      textDecoration: "none",
                      color: "#DFDDC6",
                      border: "1.5px solid rgba(223,221,198,0.45)",
                      padding: "13px 24px",
                      borderRadius: 999,
                    }}
                  >
                    {CONFIG.rezervasyonMetin}
                  </a>
                </div>

                {/* İkincil: Whatsapp / Instagram / Yorum */}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a
                    href={CONFIG.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 9, fontWeight: 300,
                      letterSpacing: "0.26em", textTransform: "uppercase",
                      textDecoration: "none",
                      color: "rgba(223,221,198,0.85)",
                      borderBottom: "1px solid rgba(223,221,198,0.25)",
                      padding: "4px 0",
                    }}
                  >
                    WhatsApp
                  </a>
                  <a
                    href={CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 9, fontWeight: 300,
                      letterSpacing: "0.26em", textTransform: "uppercase",
                      textDecoration: "none",
                      color: "rgba(223,221,198,0.85)",
                      borderBottom: "1px solid rgba(223,221,198,0.25)",
                      padding: "4px 0",
                    }}
                  >
                    Instagram
                  </a>
                  <a
                    href={CONFIG.googleYorum}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 9, fontWeight: 300,
                      letterSpacing: "0.26em", textTransform: "uppercase",
                      textDecoration: "none",
                      color: "rgba(223,221,198,0.85)",
                      borderBottom: "1px solid rgba(223,221,198,0.25)",
                      padding: "4px 0",
                    }}
                  >
                    Yorum Yap
                  </a>
                </div>
              </div>
            </div>

            {/* Sağ — harita */}
            <HaritaEmbed />
          </div>

          {/* Catering CTA */}
          <div style={{
            marginTop: 56,
            backgroundColor: "#ffffff",
            borderRadius: 24,
            padding: "40px 36px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            border: "1px solid rgba(77,102,27,0.08)",
          }}>
            <div>
              <p style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 10, fontWeight: 300,
                letterSpacing: "0.45em", textTransform: "uppercase",
                color: "#4D661B", marginBottom: 12,
              }}>
                Catering & Özel Etkinlik
              </p>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                color: "#1C1C1A",
                fontSize: "clamp(1.5rem, 3vw, 2.8rem)",
                fontWeight: 300, lineHeight: 1.15,
              }}>
                Lezzetlerimizi <em style={{ color: "#4D661B", fontStyle: "italic" }}>davetinize taşıyalım</em>
              </h2>
            </div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              color: "rgba(28,28,26,0.55)",
              fontSize: 15, lineHeight: 1.65,
              maxWidth: 560,
            }}>
              Doğum günü, nişan, kurumsal toplantı veya özel buluşma — Antakya lezzetlerini
              modern sunumla masanıza taşıyoruz. Menü kişiselleştirme imkânıyla.
            </p>
            <div>
              <a
                href={`https://wa.me/${CONFIG.whatsapp}?text=Merhaba%2C%20catering%20hizmeti%20hakkında%20bilgi%20almak%20istiyorum.`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 10, fontWeight: 300,
                  letterSpacing: "0.28em", textTransform: "uppercase",
                  textDecoration: "none",
                  color: "#DFDDC6",
                  backgroundColor: "#7A8957",
                  padding: "13px 26px",
                  borderRadius: 8,
                }}
              >
                Teklif Al
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                  <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
