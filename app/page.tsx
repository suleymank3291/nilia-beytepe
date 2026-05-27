import Hero from "@/components/Hero";
import Karsilama from "@/components/Karsilama";
import OneCikanKategoriler from "@/components/sections/OneCikanKategoriler";
import CateringSection from "@/components/sections/CateringSection";
import KavanozlarSection from "@/components/sections/KavanozlarSection";
import ZeytinyagiSection from "@/components/sections/ZeytinyagiSection";
import SosyalMedya from "@/components/sections/SosyalMedya";
import MusteriYorumlari from "@/components/sections/MusteriYorumlari";
import Footer from "@/components/Footer";

// ── Placeholder component ─────────────────────────────────────
function Placeholder({
  label,
  bg,
  textColor = "rgba(255,255,255,0.25)",
  height = 480,
}: {
  label: string;
  bg: string;
  textColor?: string;
  height?: number;
}) {
  return (
    <section
      style={{
        background: bg,
        height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 9,
          fontWeight: 300,
          letterSpacing: "0.4em",
          textTransform: "uppercase",
          color: textColor,
          border: `1px solid ${textColor}`,
          padding: "8px 18px",
          borderRadius: 999,
        }}
      >
        {label}
      </span>
    </section>
  );
}

// ── Sayfa ────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main>
      {/* ── 1. HERO — TAM ─────────────────────────────────── */}
      <Hero />

      {/* ── 2. KARŞILAMA — TAM ────────────────────────────── */}
      <Karsilama />

      {/* ── 3. ÖNE ÇIKAN KATEGORİLER ─────────────────────── */}
      <OneCikanKategoriler />

      {/* ── 4. KISA YAZI / ALINTI ────────────────────────── */}
      <section style={{
        backgroundColor: "#DFDDC6",
        padding: "120px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <div style={{ maxWidth: 860, textAlign: "center" }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(2rem, 4.5vw, 3rem)",
            fontWeight: 300,
            fontStyle: "italic",
            color: "#4D661B",
            lineHeight: 1.4,
            margin: 0,
          }}>
            "Hatay mutfağının özü gösterişte değil, malzemenin kalitesinde ve sadeliğinde gizli."
          </p>
        </div>
      </section>

      {/* ── 5. CATERİNG ──────────────────────────────────── */}
      <CateringSection />

      {/* ── 6. KAVANOZLAR ────────────────────────────────── */}
      <KavanozlarSection />

      {/* ── 7. ZEYTİNYAĞI FLEX ───────────────────────────── */}
      <ZeytinyagiSection />

      {/* ── 8. SOSYAL MEDYA ──────────────────────────────── */}
      <SosyalMedya />

      {/* ── 9. GOOGLE YORUMLARI ───────────────────────────── */}
      <MusteriYorumlari />

      {/* ── FOOTER ────────────────────────────────────────── */}
      <Footer />
    </main>
  );
}
