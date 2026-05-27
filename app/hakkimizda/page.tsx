"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── İçerik ───────────────────────────────────────────────
const AYRAC_CUMLELER = [
  "Geçmişte kalan her aile sofrasında, bugünün bir lezzeti gizlidir.",
  "Antakya mutfağı gösterişte değil, malzemenin kalitesinde ve sadeliğinde gizlidir.",
];

const BOLUMLER = [
  {
    etiket: "Kuruluş Hikâyemiz",
    baslikDuz: "İki kız kardeşin",
    baslikItalic: "ortak bir hayali",
    metin:
      "Nilia'nın hikâyesi çok kişisel ve köklü bir yerden başlıyor. Çisel Avcı ve Nilşah Karakaya — tüm ataları Hataylı iki kız kardeş. Biri matematik öğretmeni, diğeri inşaat mühendisi; hayat ikisini farklı alanlarda şekillendirmiş olsa da ortak noktaları hep aynıydı: yemekle kurdukları derin bağ ve Hatay kültürüne olan aidiyet. Hatay sofralarında büyümek, paylaşmanın ve birlikte üretmenin ne demek olduğunu onlara çok erken öğretti. O kalabalık sofralar, uzun kahvaltılar, zeytinyağı kokusunun eve yayılması… tüm bu anılar zamanla içlerinde bir hayale dönüştü. Bu kültürü, bu samimiyeti ve o gerçek lezzet duygusunu daha fazla insana ulaştırma isteği Nilia'nın çıkış noktası oldu.",
    gorsel: "/images/hakkimizda/1.jpg"
  },
  {
    etiket: "Mekânımız",
    baslikDuz: "Bir adım atınca",
    baslikItalic: "hissedilen yer",
    metin:
      "Nilia'yı kurarken amaçları sadece yemek sunan bir mekân yaratmak değildi. Misafirler içeri adım attıklarında bir hikâyenin parçası olduklarını hissedecekleri, samimi ama aynı zamanda özenli bir deneyim yaşamalarını istediler. Beytepe'nin kalabalığı içinde, bir an için yavaşlamanın mümkün olduğu bir alan. Modern bir atmosferde, kökleri çok derinlere uzanan bir mutfak kültürünü anlatmak… Nilia aslında geçmişle bugün arasında kurulan çok özel bir köprü. Masaya oturduğunuzda değişen şey yalnızca hız değil; ışık, koku ve atmosferin tamamı sizi karşılıyor.",
    gorsel: "/images/hakkimizda/2.png"
  },
  {
    etiket: "Antakya Mutfağı",
    baslikDuz: "Her lokmada",
    baslikItalic: "bir coğrafyanın ruhu",
    metin:
      "Antakya mutfağı, Akdeniz'in güneşini, Anadolu'nun toprağını ve Levant'ın baharat zenginliğini tek bir sofrada buluşturan eşsiz bir miras. Humustan muhammara'ya, kaytaz böreğinden künefe'ye uzanan bu geniş yelpaze; zeytinyağının, zahter'in ve nar ekşisinin birbirini tamamladığı derin bir lezzet dilidir. Nilia'da her şey mümkün olduğunca doğal, taze ve gerçek — hazır ürünlerden özellikle uzak duruyoruz. Aileden gelen tarifleri olduğu gibi sunmak yerine bugünün dünyasına adapte ediyoruz: sunumdan porsiyonlamaya kadar modern bir yaklaşımla, ancak özü hiç değiştirmeden. Bir tabağa baktığınızda hem geçmişin sıcaklığını hem de bugünün zarafetini aynı anda hissediyorsunuz.",
    gorsel: "/images/hakkimizda/3.jpg"
  },
];

// ── Görsel placeholder ────────────────────────────────────
function GorselPlaceholder({ yesil }: { yesil: boolean }) {
  return (
    <div style={{
      width: "min(320px, 100%)",
      aspectRatio: "3/4",
      borderRadius: 20,
      flexShrink: 0,
      background: yesil
        ? "linear-gradient(145deg, rgba(223,221,198,0.08) 0%, rgba(223,221,198,0.04) 100%)"
        : "linear-gradient(145deg, #E4DDD3 0%, #C8C0B4 100%)",
      border: yesil
        ? "1px solid rgba(223,221,198,0.12)"
        : "1px solid rgba(200,192,180,0.4)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <span style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: 9, fontWeight: 300,
        letterSpacing: "0.4em",
        textTransform: "uppercase",
        color: yesil ? "rgba(223,221,198,0.25)" : "rgba(28,28,26,0.2)",
        border: `1px solid ${yesil ? "rgba(223,221,198,0.15)" : "rgba(28,28,26,0.12)"}`,
        padding: "8px 18px",
        borderRadius: 999,
      }}>
        Görsel — yakında
      </span>
    </div>
  );
}

// ── Tek zigzag bölüm ─────────────────────────────────────
function BolumSatir({ b, i }: { b: (typeof BOLUMLER)[number]; i: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const yesil = i % 2 !== 0;
  const bg           = yesil ? "#7A8957" : "#DFDDC6";
  const etiketRenk   = yesil ? "rgba(223,221,198,0.5)"  : "#4D661B";
  const baslikRenk   = yesil ? "#DFDDC6"                : "#1C1C1A";
  const italicRenk   = yesil ? "rgba(223,221,198,0.55)" : "#4D661B";
  const metinRenk    = yesil ? "rgba(223,221,198,0.65)" : "rgba(28,28,26,0.62)";
  const ayracRenk    = yesil ? "rgba(223,221,198,0.22)" : "rgba(77,102,27,0.22)";

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".hk-item"),
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1, y: 0,
          duration: 0.85, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 72%" },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div style={{ backgroundColor: bg }}>
      <div
        ref={rowRef}
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 40px",
          display: "flex",
          flexDirection: i % 2 !== 0 ? "row-reverse" : "row",
          alignItems: "center",
          gap: 64,
          flexWrap: "wrap",
        }}
      >
        <div className="hk-item" style={{
          position: "relative",
          width: "min(320px, 100%)",
          aspectRatio: "3/4",
          borderRadius: 20,
          flexShrink: 0,
          overflow: "hidden",
          boxShadow: "0 24px 64px rgba(28,28,26,0.1)",
        }}>
          <Image
            src={b.gorsel}
            alt={b.baslikDuz}
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, 320px"
          />
        </div>

        <div style={{ flex: 1, minWidth: 280 }}>
          <p className="hk-item" style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 10, fontWeight: 300,
            letterSpacing: "0.5em", textTransform: "uppercase",
            color: etiketRenk, marginBottom: 20,
          }}>
            {b.etiket}
          </p>
          <h2 className="hk-item" style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            color: baslikRenk,
            fontSize: "clamp(2rem, 3.6vw, 3.6rem)",
            fontWeight: 300, lineHeight: 1.08, marginBottom: 24,
          }}>
            {b.baslikDuz}
            <br />
            <em style={{ color: italicRenk, fontStyle: "italic" }}>{b.baslikItalic}</em>
          </h2>
          <div className="hk-item" style={{
            width: 36, height: 1,
            backgroundColor: ayracRenk, marginBottom: 24,
          }} />
          <p className="hk-item" style={{
            fontFamily: "'DM Sans', sans-serif",
            color: metinRenk,
            fontSize: "clamp(0.95rem, 1.15vw, 1.12rem)",
            lineHeight: 1.85,
          }}>
            {b.metin}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Ayraç alıntı bloğu ────────────────────────────────────
function Ayrac({ metin, yesilBg }: { metin: string; yesilBg: boolean }) {
  return (
    <div style={{
      backgroundColor: yesilBg ? "#7A8957" : "#DFDDC6",
      padding: "52px 24px",
    }}>
      <p style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        color: yesilBg ? "#DFDDC6" : "#4D661B",
        fontSize: "clamp(1.4rem, 2.6vw, 2.4rem)",
        fontWeight: 300, lineHeight: 1.5,
        textAlign: "center", fontStyle: "italic",
        opacity: 0.82, maxWidth: 720, margin: "0 auto",
      }}>
        {metin}
      </p>
    </div>
  );
}

// ── Sayfa ─────────────────────────────────────────────────
export default function HakkimizdaPage() {
  return (
    <div style={{ backgroundColor: "#DFDDC6" }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        paddingTop: 144, paddingBottom: 64,
        display: "flex", flexDirection: "column",
        alignItems: "center", textAlign: "center",
        padding: "144px 24px 64px",
      }}>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 10, fontWeight: 300,
          letterSpacing: "0.5em", textTransform: "uppercase",
          color: "rgba(28,28,26,0.35)", marginBottom: 20,
        }}>
          Nilia Beytepe
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          color: "#4D661B",
          fontSize: "clamp(3rem, 7vw, 6.5rem)",
          fontWeight: 300, lineHeight: 1.02,
          letterSpacing: "-0.01em", marginBottom: 28,
        }}>
          Bizi{" "}
          <em style={{ color: "#1C1C1A", fontStyle: "italic" }}>Tanıyın</em>
        </h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          color: "rgba(28,28,26,0.5)",
          fontSize: "1.05rem", lineHeight: 1.75,
          maxWidth: 560,
        }}>
          Hatay topraklarından gelen lezzetler, iki kız kardeşin özlemi ve
          Antakya mutfağının Ankara'ya taşınan derin mirası.
        </p>
      </section>

      {/* İlk alıntı */}
      <Ayrac
        metin={"\"Bu kültürü, bu samimiyeti ve o gerçek lezzet duygusunu daha fazla insana ulaştırma isteği — Nilia’nın çıkış noktası oldu.\""}
        yesilBg={false}
      />

      {/* Zigzag bölümler */}
      <section>
        {BOLUMLER.map((b, i) => (
          <React.Fragment key={b.etiket}>
            {i > 0 && (
              <Ayrac
                metin={AYRAC_CUMLELER[i - 1]}
                yesilBg={i % 2 !== 0}
              />
            )}
            <BolumSatir b={b} i={i} />
          </React.Fragment>
        ))}
      </section>

      <Footer />
    </div>
  );
}
