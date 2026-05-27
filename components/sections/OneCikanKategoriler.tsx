"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const KATEGORILER = [
  {
    id: "kahvalti", num: "01", label: "Kahvaltı", sub: "Serpme & Yöresel", menuKat: 0,
    gorseller: [
      "/images/kategoriler/kahvalti/2024-10-07_DA0A8U2o2uH-1.jpg",
      "/images/kategoriler/kahvalti/2024-10-18_DBQUweUtHcl-1.jpg",
      "/images/kategoriler/kahvalti/2024-11-27_DC3nr-Ag4oR-2.jpg",
      "/images/kategoriler/kahvalti/2024-12-02_DDEUHnRg2WF-2.jpg",
      "/images/kategoriler/kahvalti/2025-01-07_DEheP5GNeZD-1.jpg",
      "/images/kategoriler/kahvalti/2025-01-07_DEheP5GNeZD-2.jpg",
      "/images/kategoriler/kahvalti/2025-01-30_DFcfQj0Ns9r-2.jpg",
      "/images/kategoriler/kahvalti/2025-01-30_DFcfQj0Ns9r-3.jpg",
      "/images/kategoriler/kahvalti/2025-01-30_DFcfQj0Ns9r-4.jpg",
      "/images/kategoriler/kahvalti/2025-01-30_DFcfQj0Ns9r-5.jpg",
      "/images/kategoriler/kahvalti/2025-02-21_DGU2L3rt_yU-1.jpg",
      "/images/kategoriler/kahvalti/2025-02-21_DGU2L3rt_yU-2.jpg",
      "/images/kategoriler/kahvalti/2025-02-21_DGU2L3rt_yU-3.jpg",
      "/images/kategoriler/kahvalti/2025-02-21_DGU2L3rt_yU-4.jpg",
      "/images/kategoriler/kahvalti/2025-02-21_DGU2L3rt_yU-5.jpg",
      "/images/kategoriler/kahvalti/2025-02-21_DGU2L3rt_yU-6.jpg",
      "/images/kategoriler/kahvalti/2025-02-21_DGU2L3rt_yU-7.jpg",
      "/images/kategoriler/kahvalti/2025-02-21_DGU2L3rt_yU-8.jpg",
      "/images/kategoriler/kahvalti/2025-04-21_DItE2YCNimG-1.jpg",
      "/images/kategoriler/kahvalti/2025-04-21_DItE2YCNimG-2.jpg",
      "/images/kategoriler/kahvalti/2025-04-21_DItE2YCNimG-4.jpg",
      "/images/kategoriler/kahvalti/2025-05-12_DJi3foSt8XI-1.jpg",
      "/images/kategoriler/kahvalti/2025-05-12_DJi3foSt8XI-2.jpg",
      "/images/kategoriler/kahvalti/2025-05-12_DJi3foSt8XI-5.jpg",
      "/images/kategoriler/kahvalti/2025-06-10_DKtrf3Etb1--1.jpg",
      "/images/kategoriler/kahvalti/2025-08-06_DNAjZNMN-EG-1.jpg",
      "/images/kategoriler/kahvalti/2025-08-21_DNnDPTmNL3k-2.jpg",
      "/images/kategoriler/kahvalti/2025-08-21_DNnDPTmNL3k-3.jpg",
      "/images/kategoriler/kahvalti/2025-08-21_DNnDPTmNL3k-4.jpg",
      "/images/kategoriler/kahvalti/2025-08-21_DNnDPTmNL3k-6.jpg",
      "/images/kategoriler/kahvalti/2025-08-21_DNnDPTmNL3k-7.jpg",
      "/images/kategoriler/kahvalti/2025-08-21_DNnDPTmNL3k-8.jpg",
      "/images/kategoriler/kahvalti/2025-08-21_DNnDPTmNL3k-9.jpg",
      "/images/kategoriler/kahvalti/2025-09-24_DO-ngXdjfXn-1.jpg",
      "/images/kategoriler/kahvalti/2025-10-06_DPdi3-ZDbCt-1.jpg",
      "/images/kategoriler/kahvalti/2025-10-12_DPtfagBDJj2-1.jpg",
      "/images/kategoriler/kahvalti/2025-10-24_DQMGZGTDVeg-1.jpg",
      "/images/kategoriler/kahvalti/2026-02-23_DVGZ1ObjH_--3.jpg",
      "/images/kategoriler/kahvalti/2026-02-23_DVGZ1ObjH_--4.jpg",
      "/images/kategoriler/kahvalti/2026-03-17_DV-jNeWDWqu-1.jpg",
    ],
  },
  {
    id: "mezeler", num: "02", label: "Mezeler", sub: "Antakya usulü", menuKat: 4,
    gorseller: [
      "/images/kategoriler/mezeler/2024-09-30_DAiPErvI7oU-4.jpg",
      "/images/kategoriler/mezeler/2024-10-16_DBLWFSFNnbK-1.jpg",
      "/images/kategoriler/mezeler/2024-12-20_DDyrMxetA9E-1.jpg",
      "/images/kategoriler/mezeler/2025-01-09_DEm2fYVtVlg-1.jpg",
      "/images/kategoriler/mezeler/2025-01-14_DEzArHtNGKe-1.jpg",
      "/images/kategoriler/mezeler/2025-01-18_DE9q8zcNBgs-1.jpg",
      "/images/kategoriler/mezeler/2025-02-12_DF-LRIpNl7v-1.jpg",
      "/images/kategoriler/mezeler/2025-02-12_DF-LRIpNl7v-2.jpg",
      "/images/kategoriler/mezeler/2025-02-12_DF-LRIpNl7v-3.jpg",
      "/images/kategoriler/mezeler/2025-02-12_DF-LRIpNl7v-4.jpg",
      "/images/kategoriler/mezeler/2025-02-12_DF-LRIpNl7v-5.jpg",
      "/images/kategoriler/mezeler/2025-04-18_DIlhAt0tnGd-1.jpg",
      "/images/kategoriler/mezeler/2025-04-24_DI0h1nrNTv0-1.jpg",
      "/images/kategoriler/mezeler/2025-05-02_DJJQHnPNxtu-1.jpg",
      "/images/kategoriler/mezeler/2025-05-02_DJJQHnPNxtu-2.jpg",
      "/images/kategoriler/mezeler/2025-05-02_DJJQHnPNxtu-3.jpg",
      "/images/kategoriler/mezeler/2025-06-02_DKZNB26NYr8-1.jpg",
      "/images/kategoriler/mezeler/2025-06-13_DK1e1nkNZd7-2.jpg",
      "/images/kategoriler/mezeler/2025-09-01_DODXjd2DQve-2.jpg",
      "/images/kategoriler/mezeler/2025-12-04_DR1qmFVjL3i-1.jpg",
      "/images/kategoriler/mezeler/2026-02-02_DUP3vIDDIrw-1.jpg",
      "/images/kategoriler/mezeler/2026-03-01_DVWDDVeDNpD-1.jpg",
      "/images/kategoriler/mezeler/2026-03-11_DVvgWYdjKBD-1.jpg",
      "/images/kategoriler/mezeler/2026-03-26_DWWHwUHDeum-1.jpg",
    ],
  },
  {
    id: "borek", num: "03", label: "Börek & Ekmek", sub: "El yapımı", menuKat: 1,
    gorseller: [
      "/images/kategoriler/borek/2024-11-29_DC8jd_5A6Ie-1.jpg",
      "/images/kategoriler/borek/2024-12-25_DD_lPE_NiY2-1.jpg",
      "/images/kategoriler/borek/2024-12-30_DEMmn28tiDa-1.jpg",
      "/images/kategoriler/borek/2025-01-03_DEWrypRtgWx-3.jpg",
      "/images/kategoriler/borek/2025-02-25_DGfPeBRtn5m-1.jpg",
      "/images/kategoriler/borek/2025-03-15_DHN8F_5tJbI-1.jpg",
      "/images/kategoriler/borek/2025-04-03_DH-1UHaNqID-1.jpg",
      "/images/kategoriler/borek/2025-05-28_DKMR3RsNy3b-1.jpg",
      "/images/kategoriler/borek/2025-12-22_DSkaotJDDuM-1.jpg",
    ],
  },
  {
    id: "tatli", num: "04", label: "Tatlılar", sub: "Künefe, kadayıf", menuKat: 3,
    gorseller: [
      "/images/kategoriler/tatli/2024-10-11_DA-gOuXIV2F-1.jpg",
      "/images/kategoriler/tatli/2024-11-08_DCGkIwkN103-1.jpg",
      "/images/kategoriler/tatli/2024-11-13_DCTa3mgoSZg-1.jpg",
      "/images/kategoriler/tatli/2024-12-04_DDJeKwJNjpl-1.jpg",
      "/images/kategoriler/tatli/2024-12-11_DDbjf-hNHAA-1.jpg",
      "/images/kategoriler/tatli/2024-12-16_DDoVZxjt_x_-1.jpg",
      "/images/kategoriler/tatli/2025-02-18_DGNntbetFhI-2.jpg",
      "/images/kategoriler/tatli/2025-03-16_DHQMUfjtq7u-1.jpg",
      "/images/kategoriler/tatli/2025-03-27_DHsggEZtC5v-1.jpg",
      "/images/kategoriler/tatli/2025-03-27_DHsggEZtC5v-3.jpg",
      "/images/kategoriler/tatli/2025-03-27_DHsggEZtC5v-4.jpg",
      "/images/kategoriler/tatli/2025-06-18_DLCEfwFtqVN-1.jpg",
      "/images/kategoriler/tatli/2026-02-19_DU7yclXjful-1.jpg",
    ],
  },
  {
    id: "granola", num: "05", label: "Granola & Pancake", sub: "Sağlıklı seçenekler", menuKat: 3,
    gorseller: [
      "/images/kategoriler/granola/2024-10-14_DBGJ1iYtMQm-1.jpg",
      "/images/kategoriler/granola/2024-12-23_DD6abaPtLDu-1.jpg",
      "/images/kategoriler/granola/2024-12-23_DD6abaPtLDu-2.jpg",
      "/images/kategoriler/granola/2025-01-01_DESB3PctUAO-1.jpg",
      "/images/kategoriler/granola/2025-01-17_DE6xPnQtxfB-1.jpg",
      "/images/kategoriler/granola/2025-01-21_DFFRkHMNZTx-3.jpg",
      "/images/kategoriler/granola/2025-03-05_DGzzqNRIEeM-1.jpg",
      "/images/kategoriler/granola/2026-03-23_DWOBKmvDT2M-1.jpg",
    ],
  },
  {
    id: "tost", num: "06", label: "Tost & Sandviç", sub: "Antakya tostu", menuKat: 1,
    gorseller: [
      "/images/kategoriler/tost/2025-05-20_DJ4KmD1IhLu-1.jpg",
      "/images/kategoriler/tost/2025-05-20_DJ4KmD1IhLu-2.jpg",
      "/images/kategoriler/tost/2025-10-18_DP8cAAvDPBZ-1.jpg",
      "/images/kategoriler/tost/2025-10-18_DP8cAAvDPBZ-2.jpg",
      "/images/kategoriler/tost/2025-10-18_DP8cAAvDPBZ-3.jpg",
      "/images/kategoriler/tost/2026-01-13_DTchy8RjTzY-1.jpg",
      "/images/kategoriler/tost/2026-01-13_DTchy8RjTzY-2.jpg",
      "/images/kategoriler/tost/2026-01-13_DTchy8RjTzY-3.jpg",
    ],
  },
];

const LOOP_MS = 500;
const DISPLAY_CATEGORIES = KATEGORILER.slice(0, 5); // 3-2 grid için ilk 5 kategoriyi alıyoruz

const Y_STRAIGHT = [15, 15, 15, 15];
const Y_CURVED   = [4,  26, 26, 4 ];

function CategoryCard({ category }: { category: typeof KATEGORILER[0] }) {
  const [hovered, setHovered] = useState(false);
  const [frameIdx, setFrameIdx] = useState(0);
  const [textY, setTextY] = useState(0);

  const imgRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const prog = useRef({ t: 0 });
  const loopRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Slayt gösterisi (Hover durumunda resimler değişir)
  useEffect(() => {
    if (hovered) {
      loopRef.current = setInterval(() => {
        setFrameIdx((prev) => (prev + 1) % category.gorseller.length);
      }, LOOP_MS);
    } else {
      if (loopRef.current) clearInterval(loopRef.current);
      setFrameIdx(0);
    }
    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, [hovered, category.gorseller.length]);

  // Arc morph (düz ↔ eğri)
  useEffect(() => {
    const p = prog.current;
    const yFrom = hovered ? Y_STRAIGHT : Y_CURVED;
    const yTo   = hovered ? Y_CURVED   : Y_STRAIGHT;
    gsap.killTweensOf(p);
    p.t = 0;
    gsap.to(p, {
      t: 1,
      duration: 0.55,
      ease: "power2.inOut",
      onUpdate() {
        const y = yFrom.map((a, i) => +(a + (yTo[i] - a) * p.t).toFixed(2));
        pathRef.current?.setAttribute("d", `M 5,${y[0]} C 40,${y[1]} 80,${y[2]} 115,${y[3]}`);
      },
    });
  }, [hovered]);

  const handleEnter = useCallback(() => {
    const w = imgRef.current?.offsetWidth ?? 0;
    // Yazının daireye tam yapışması için aşağı kayma miktarını düşürdük
    setTextY(w * 0.05);
    setHovered(true);
  }, []);

  const handleLeave = useCallback(() => {
    setTextY(0);
    setHovered(false);
  }, []);

  return (
    <Link href={`/menu?kat=${category.menuKat}`} className="flex flex-col items-center" style={{ textDecoration: "none", width: "100%", maxWidth: "250px", margin: "0 auto" }}>
      <div
        ref={imgRef}
        style={{ position: "relative", width: "100%", aspectRatio: "1/1", cursor: "pointer" }}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            overflow: "hidden",
            transform: hovered ? "scale(1.35)" : "scale(1)",
            borderRadius: hovered ? "50%" : "16px",
            transition: "transform 0.4s ease-in-out, border-radius 0.4s ease-in-out",
            transformOrigin: "center",
            boxShadow: hovered ? "0 24px 48px rgba(28,28,26,0.15)" : "none",
            zIndex: hovered ? 10 : 1,
          }}
        >
          {category.gorseller.map((gorsel, i) => (
            <Image
              key={gorsel}
              src={gorsel}
              alt={category.label}
              fill
              style={{
                objectFit: "cover",
                opacity: i === frameIdx ? 1 : 0,
                transition: "opacity 0.25s ease-in-out",
              }}
              sizes="(max-width: 768px) 100vw, 33vw"
              priority={i === 0}
            />
          ))}
          {/* Karartma katmanı */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(28,28,26,0.12)",
              opacity: hovered ? 0 : 1,
              transition: "opacity 0.4s",
            }}
          />
        </div>
      </div>

      {/* Arc yazı */}
      <div
        style={{
          width: "130%",
          marginLeft: "-15%",
          marginTop: "1.75rem",
          height: "2.5rem",
          transform: `translateY(${textY}px)`,
          transition: "transform 0.55s ease-in-out",
          position: "relative",
          zIndex: 11,
        }}
      >
        <svg
          viewBox="0 0 120 32"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", overflow: "visible" }}
        >
          <defs>
            <path
              ref={pathRef}
              id={`arc-${category.id}`}
              d="M 5,15 C 40,15 80,15 115,15"
            />
          </defs>
          <text
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="7.5"
            fontStyle="italic"
            fontWeight="300"
            style={{ fill: hovered ? "#C8908A" : "#DFDDC6", transition: "fill 0.55s ease" }}
          >
            <textPath href={`#arc-${category.id}`} startOffset="50%" textAnchor="middle">
              {category.label}
            </textPath>
          </text>
        </svg>
      </div>
    </Link>
  );
}

export default function OneCikanKategoriler() {
  return (
    <section style={{ backgroundColor: "#7A8957", padding: "120px 24px 160px", overflow: "hidden" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        
        {/* Başlık */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <p style={{
            fontFamily: "'Jost', sans-serif", fontSize: 10, fontWeight: 300,
            letterSpacing: "0.45em", textTransform: "uppercase",
            color: "rgba(223,221,198,0.5)", marginBottom: 20,
          }}>
            Restoran Menüsü
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(36px, 4.5vw, 56px)", fontWeight: 300,
            color: "#DFDDC6", margin: 0,
          }}>
            Nilia mutfağının{" "}
            <em style={{ color: "#C8908A", fontStyle: "italic" }}>öne çıkanları</em>
          </h2>
        </div>

        {/* 3-2 Grid Container */}
        <div style={{ display: "flex", flexDirection: "column", gap: "120px" }}>
          
          {/* 1. Satır: 3 Kategori */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "5vw",
            justifyContent: "center",
          }}>
            {DISPLAY_CATEGORIES.slice(0, 3).map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
          
          {/* 2. Satır: 2 Kategori (Ortalanmış) */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 300px))",
            gap: "5vw",
            justifyContent: "center",
          }}>
            {DISPLAY_CATEGORIES.slice(3, 5).map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
