"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CONFIG from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

const SUB_ITEMS = ["Soğuk Sıkım", "·", "Natürel Sızma", "·", "Erken Hasat"];
const TITLE_L   = "Altınözü";
const TITLE_R   = "Saurani";

// Faz 4 — şişe başlıkları ve ödül rozetleri spin hızları
const SPIN_SPEEDS = [14, -18, 16, -13, 20]; // + = CW, - = CCW

export default function ZeytinyagiSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const img1Ref    = useRef<HTMLDivElement>(null);
  const img2Ref    = useRef<HTMLDivElement>(null);
  const titleLRef  = useRef<HTMLSpanElement>(null);
  const titleRRef  = useRef<HTMLSpanElement>(null);
  const subRefs    = useRef<(HTMLSpanElement | null)[]>([]);

  // ── Faz 3 ─────────────────────────────────────────────────
  const img3Ref    = useRef<HTMLDivElement>(null);
  const p3LabelRef = useRef<HTMLParagraphElement>(null);
  const p3TitleRef = useRef<HTMLHeadingElement>(null);
  const p3FeatRefs = useRef<(HTMLLIElement | null)[]>([]);

  // ── Faz 4 ─────────────────────────────────────────────────
  const szimaRef   = useRef<HTMLDivElement>(null);   // sızma.svg sol sütun
  const sauraniRef = useRef<HTMLDivElement>(null);   // saurani.svg sağ sütun
  const p4InfoLRef = useRef<HTMLDivElement>(null);   // sol: isim + cta
  const p4InfoRRef = useRef<HTMLDivElement>(null);   // sağ: isim + cta
  const odeulRefs  = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const leftChars  = Array.from(el.querySelectorAll<HTMLElement>(".zy-title-l .zy-char"));
    const rightChars = Array.from(el.querySelectorAll<HTMLElement>(".zy-title-r .zy-char"));
    const vw = window.innerWidth;

    const leftCharRects  = leftChars.map(c => c.getBoundingClientRect());
    const rightCharRects = rightChars.map(c => c.getBoundingClientRect());

    const img1El = img1Ref.current!;
    const img2El = img2Ref.current!;

    const ctx = gsap.context(() => {

      // ── Başlangıç durumları ─────────────────────────────────
      gsap.set(img1El,            { y: 120, opacity: 0 });
      gsap.set(img2El,            { y: -90, opacity: 0, scale: 1.14 });
      gsap.set(titleLRef.current, { x: 180, opacity: 0 });
      gsap.set(titleRRef.current, { x: -180, opacity: 0 });
      gsap.set(subRefs.current.filter(Boolean), { yPercent: 110 });

      // Faz 3
      gsap.set(img3Ref.current,   { opacity: 0, scale: 0.9, y: 50 });
      gsap.set(p3LabelRef.current, { yPercent: 115 });
      gsap.set(p3TitleRef.current, { opacity: 0, y: 36 });
      gsap.set(p3FeatRefs.current.filter(Boolean), { opacity: 0, x: -20 });

      // Faz 4 — soldan sola, sağdan sağa
      gsap.set(szimaRef.current,   { x: -vw * 1.2, opacity: 0 }); // sol kenardan gelir, sola gider
      gsap.set(sauraniRef.current, { x:  vw * 1.2, opacity: 0 }); // sağ kenardan gelir, sağa gider
      gsap.set(p4InfoLRef.current, { opacity: 0, y: 20 });
      gsap.set(p4InfoRRef.current, { opacity: 0, y: 20 });
      gsap.set(odeulRefs.current.filter(Boolean), { scale: 0, opacity: 0 });

      // ── Master Timeline ─────────────────────────────────────
      const master = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      // ── FAZ 1 — Reveal ──────────────────────────────────────
      master.addLabel("reveal");
      master.to(img1El, { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, "reveal");
      master.to(img2El, { y: 0, opacity: 1, scale: 1,      duration: 1.2, ease: "power2.out" }, "reveal");
      master.to(titleLRef.current, { x: 0, opacity: 1, duration: 1, ease: "power3.out" }, "reveal");
      master.to(titleRRef.current, { x: 0, opacity: 1, duration: 1, ease: "power3.out" }, "reveal");
      master.to(subRefs.current.filter(Boolean), {
        yPercent: 0, stagger: 0.12, duration: 0.65, ease: "power3.out",
      }, "reveal+=0.45");

      master.to({}, { duration: 1.8 });

      // ── FAZ 2 — Görseller dışa kayar ────────────────────────
      master.addLabel("slide");
      master.to(img1El, { x: -vw * 0.65, duration: 2.6, ease: "power2.inOut" }, "slide");
      master.to(img2El, { x:  vw * 0.65, duration: 2.6, ease: "power2.inOut" }, "slide");

      // ── FAZ 3 — 3.jpg + metin ───────────────────────────────
      master.addLabel("reveal3", "slide+=1.5");

      master.to(img3Ref.current, {
        opacity: 1, scale: 1, y: 0, duration: 1.6, ease: "power3.out",
      }, "reveal3");
      master.to(p3LabelRef.current, {
        yPercent: 0, duration: 0.7, ease: "power3.out",
      }, "reveal3+=0.45");
      master.to(p3TitleRef.current, {
        opacity: 1, y: 0, duration: 1.0, ease: "power3.out",
      }, "reveal3+=0.65");
      master.to(p3FeatRefs.current.filter(Boolean), {
        opacity: 1, x: 0, stagger: 0.13, duration: 0.7, ease: "power2.out",
      }, "reveal3+=1.1");

      // master.to({}, { duration: 2 }); // okuma süresi (bekleme kaldırıldı)

      // ── FAZ 4 — Şişeler + ödüller ───────────────────────────
      master.addLabel("reveal4");

      // Şişeler aynı anda kayar — sızma sağdan sola, saurani soldan sağa
      master.to(szimaRef.current, {
        x: 0, opacity: 1, duration: 2.0, ease: "power3.out",
      }, "reveal4");
      master.to(sauraniRef.current, {
        x: 0, opacity: 1, duration: 2.0, ease: "power3.out",
      }, "reveal4");

      // Ürün isimleri + CTA — şişeler yarıda iken reveal
      master.to(p4InfoLRef.current, {
        opacity: 1, y: 0, duration: 0.9, ease: "power2.out",
      }, "reveal4+=0.7");
      master.to(p4InfoRRef.current, {
        opacity: 1, y: 0, duration: 0.9, ease: "power2.out",
      }, "reveal4+=0.85");

      // Ödül rozetleri — scale-in stagger + reveal bitince sürekli dönüş
      CONFIG.zeytinyagi.oduller.forEach((_, i) => {
        const odeulEl = odeulRefs.current[i];
        if (!odeulEl) return;
        master.to(odeulEl, {
          scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.5)",
          onComplete() {
            gsap.killTweensOf(odeulEl, "rotation");
            const spd = SPIN_SPEEDS[i];
            gsap.to(odeulEl, {
              rotation: Math.sign(spd) * 360,
              duration: Math.abs(spd),
              repeat: -1,
              ease: "none",
            });
          },
          onReverseComplete() {
            gsap.killTweensOf(odeulEl, "rotation");
            gsap.set(odeulEl, { rotation: 0 });
          },
        }, `reveal4+=${0.2 + i * 0.18}`);
      });

      master.to({}, { duration: 0.5 }); // son bekleme (kısaltıldı)

    }, el);

    // ── Harfler: gerçek zamanlı coverage tespiti ────────────
    const coverageCheck = () => {
      const img1Left  = img1El.getBoundingClientRect().left;
      const img2Right = img2El.getBoundingClientRect().right;

      leftChars.forEach((char, i) => {
        const hide = img1Left <= leftCharRects[i].left;
        if (hide !== (char.style.opacity === "0")) {
          char.style.opacity = hide ? "0" : "";
        }
      });
      rightChars.forEach((char, i) => {
        const hide = img2Right >= rightCharRects[i].right;
        if (hide !== (char.style.opacity === "0")) {
          char.style.opacity = hide ? "0" : "";
        }
      });
    };

    gsap.ticker.add(coverageCheck);

    return () => {
      ctx.revert();
      gsap.ticker.remove(coverageCheck);
    };
  }, []);

  return (
    <>
      <style>{`
        /* ── Zeytinyağı — scroll kilitli bölüm ── */
        .zy-wrap   { height: 1000svh; }
        .zy-sticky {
          position: sticky; top: 0;
          height: 100svh;
          background-color: #7A8957;
          overflow: hidden;
        }
        .zy-stage  { position: relative; width: 100%; height: 100%; }

        /* Başlıklar — z-index: 1 */
        .zy-title {
          position: absolute;
          top: 50%; transform: translateY(-50%);
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic; font-weight: 400;
          font-size: clamp(2.8rem, 8svw, 8.5rem);
          line-height: 1; color: #DFDDC6;
          white-space: nowrap; z-index: 1; pointer-events: none;
        }
        .zy-title-l { left:  4svw; }
        .zy-title-r { right: 4svw; }
        .zy-char { display: inline-block; }

        /* Görseller — z-index: 2 */
        .zy-images {
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          display: flex; align-items: flex-start;
          gap: clamp(10px, 1.4svw, 20px); z-index: 2;
        }
        .zy-img {
          position: relative; border-radius: 10px;
          overflow: hidden; flex-shrink: 0;
        }
        .zy-img1 { width: clamp(170px, 22svw, 320px); aspect-ratio: 3 / 4; }
        .zy-img2 { width: clamp(130px, 17svw, 248px); aspect-ratio: 3 / 4; margin-top: clamp(28px, 4svh, 60px); }

        /* Alt etiket — z-index: 3 */
        .zy-sub {
          position: absolute; bottom: 9svh; width: 100%;
          display: flex; justify-content: center; align-items: center;
          gap: clamp(12px, 2svw, 28px); z-index: 3;
        }
        .zy-sub-clip { overflow: hidden; }
        .zy-sub-span {
          display: block; font-family: 'Jost', sans-serif;
          font-size: 10px; font-weight: 300; letter-spacing: 0.38em;
          text-transform: uppercase; color: rgba(223,221,198,0.65);
        }

        /* ── Faz 3 ── */
        .zy-phase3 {
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          display: flex; align-items: center;
          gap: clamp(32px, 5svw, 80px);
          z-index: 2; pointer-events: none;
        }
        .zy-img3 { width: clamp(160px, 21svw, 310px); aspect-ratio: 3 / 4; flex-shrink: 0; }
        .zy-text3 { max-width: clamp(220px, 30svw, 440px); }
        .zy-p3-label-clip { overflow: hidden; margin-bottom: clamp(10px, 1.5svh, 18px); }
        .zy-p3-label {
          display: block; font-family: 'Jost', sans-serif;
          font-size: 10px; font-weight: 300; letter-spacing: 0.44em;
          text-transform: uppercase; color: rgba(223,221,198,0.55);
        }
        .zy-p3-title {
          font-family: 'Playfair Display', Georgia, serif; font-weight: 400;
          font-size: clamp(1.9rem, 3.5svw, 4rem); line-height: 1.15;
          color: #DFDDC6; margin: 0 0 clamp(14px, 2svh, 26px);
        }
        .zy-p3-title em { font-style: italic; color: #C3C77F; }
        .zy-p3-feats {
          list-style: none; padding: 0; margin: 0;
          display: flex; flex-direction: column; gap: clamp(10px, 1.4svh, 18px);
        }
        .zy-p3-feat {
          font-family: 'Jost', sans-serif;
          font-size: clamp(11px, 1svw, 13px); font-weight: 300;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: rgba(223,221,198,0.92);
          display: flex; align-items: center; gap: 14px;
        }
        .zy-p3-feat::before {
          content: ''; display: block; width: 22px; height: 1px;
          background: rgba(195,199,127,0.75); flex-shrink: 0;
        }

        /* ── Faz 4 ── */
        /* Şişe sütunları — sol ve sağ kenarda, ortada faz3 ile yan yana */
        .zy-bottle-col {
          position: absolute; top: 50%; transform: translateY(-50%);
          display: flex; flex-direction: column;
          align-items: center; gap: clamp(14px, 2svh, 26px);
          z-index: 3; pointer-events: none;
        }
        .zy-bottle-left  { left:  clamp(16px, 4svw, 60px); }
        .zy-bottle-right { right: clamp(16px, 4svw, 60px); }
        .zy-bottle-img {
          width: clamp(200px, 27svw, 400px);
          aspect-ratio: 1 / 1;
        }
        .zy-p4-name {
          font-family: 'Jost', sans-serif;
          font-size: clamp(9px, 0.9svw, 11px); font-weight: 300;
          letter-spacing: 0.36em; text-transform: uppercase;
          color: rgba(223,221,198,0.80); text-align: center;
        }
        .zy-p4-cta {
          font-family: 'Jost', sans-serif;
          font-size: 9px; font-weight: 300; letter-spacing: 0.3em;
          text-transform: uppercase; text-decoration: none;
          padding: 8px 18px; border-radius: 999px;
          background: #DFDDC6; color: #4D661B;
          border: 1px solid #DFDDC6;
          transition: background 0.25s, color 0.25s;
          pointer-events: all;
        }
        .zy-p4-cta:hover { background: transparent; color: #DFDDC6; }

        /* Ödül rozet satırı — üst boşlukta dikey ve yatay ortalandı */
        .zy-odeul-row {
          position: absolute;
          top: 16svh;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          gap: clamp(4px, 0.8vw, 12px);
          z-index: 3;
          white-space: nowrap;
        }
        .zy-odeul {
          pointer-events: none;
          transform-origin: center center;
          flex-shrink: 0;
          aspect-ratio: 1 / 1;
        }
        .zy-odeul img { width: 100%; height: 100%; object-fit: contain; }
        /* Görsel boyutları büyütüldü */
        .zy-odeul-0 { width: clamp(84px, 9.6vw, 136px); }
        .zy-odeul-1 { width: clamp(84px, 9.6vw, 136px); }
        .zy-odeul-2 { width: clamp(84px, 9.6vw, 136px); }
        .zy-odeul-3 { width: clamp(58px, 6.6vw,  94px); }
        .zy-odeul-4 { width: clamp(88px, 10.1vw, 144px); }

        @media (max-width: 768px) {
          .zy-title   { font-size: clamp(1.6rem, 7svw, 4rem); }
          .zy-title-l { left: 3svw; }
          .zy-title-r { right: 3svw; }
          .zy-img1    { width: 34svw; }
          .zy-img2    { width: 26svw; margin-top: 3svh; }
          .zy-phase3  { flex-direction: column; align-items: center; gap: 16px; }
          .zy-img3    { width: 50svw; }
          .zy-text3   { max-width: 82svw; }
          .zy-bottle-left  { left: 8px; }
          .zy-bottle-right { right: 8px; }
          .zy-bottle-img   { width: clamp(130px, 30svw, 220px); }
        }
      `}</style>

      <section ref={sectionRef} className="zy-wrap">
        <div className="zy-sticky">
          <div className="zy-stage">

            {/* ── Sol başlık ─────────────────────────────────── */}
            <span ref={titleLRef} className="zy-title zy-title-l">
              {TITLE_L.split("").map((char, i) => (
                <span key={i} className="zy-char">{char}</span>
              ))}
            </span>

            {/* ── Faz 1/2 Görseller ──────────────────────────── */}
            <div className="zy-images">
              <div ref={img1Ref} className="zy-img zy-img1">
                <Image src="/images/zeytinyagi/1.jpg" alt="Saurani Zeytinyağı"
                  fill sizes="(max-width:768px) 34vw, 22vw"
                  style={{ objectFit: "cover" }} priority />
              </div>
              <div ref={img2Ref} className="zy-img zy-img2">
                <Image src="/images/zeytinyagi/2.jpg" alt="Saurani Zeytinyağı"
                  fill sizes="(max-width:768px) 26vw, 17vw"
                  style={{ objectFit: "cover" }} />
              </div>
            </div>

            {/* ── Sağ başlık ─────────────────────────────────── */}
            <span ref={titleRRef} className="zy-title zy-title-r">
              {TITLE_R.split("").map((char, i) => (
                <span key={i} className="zy-char">{char}</span>
              ))}
            </span>

            {/* ── Alt etiket ─────────────────────────────────── */}
            <div className="zy-sub">
              {SUB_ITEMS.map((t, i) => (
                <div key={i} className="zy-sub-clip">
                  <span ref={(el) => { subRefs.current[i] = el; }} className="zy-sub-span">
                    {t}
                  </span>
                </div>
              ))}
            </div>

            {/* ── Faz 3 — 3.jpg + metin ─────────────────────── */}
            <div className="zy-phase3">
              <div ref={img3Ref} className="zy-img zy-img3">
                <Image src="/images/zeytinyagi/3.jpg" alt="Saurani Zeytinyağı"
                  fill sizes="(max-width:768px) 50vw, 21vw"
                  style={{ objectFit: "cover" }} />
              </div>
              <div className="zy-text3">
                <div className="zy-p3-label-clip">
                  <p ref={p3LabelRef} className="zy-p3-label">{CONFIG.zeytinyagi.ust}</p>
                </div>
                <h2 ref={p3TitleRef} className="zy-p3-title">
                  Uluslararası<br /><em>5 ödüllü</em>
                </h2>
                <ul className="zy-p3-feats">
                  {CONFIG.zeytinyagi.ozellikler.map((feat, i) => (
                    <li key={i} ref={(el) => { p3FeatRefs.current[i] = el; }} className="zy-p3-feat">
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ── Faz 4 — Sol şişe (sızma): sağdan gelir, sola gider ── */}
            <div ref={szimaRef} className="zy-bottle-col zy-bottle-left">
              <div className="zy-bottle-img">
                <Image src="/images/zeytinyagi/sızma.svg" alt="Natürel Sızma"
                  width={190} height={190} style={{ objectFit: "contain", width: "100%", height: "100%" }} />
              </div>
              <div ref={p4InfoLRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(8px,1.2svh,14px)" }}>
                <p className="zy-p4-name">Natürel Sızma</p>
                <a href={CONFIG.ctaLink} target="_blank" rel="noopener noreferrer" className="zy-p4-cta">
                  {CONFIG.ctaMetin}
                </a>
              </div>
            </div>

            {/* ── Faz 4 — Sağ şişe (saurani): soldan gelir, sağa gider ── */}
            <div ref={sauraniRef} className="zy-bottle-col zy-bottle-right">
              <div className="zy-bottle-img" style={{ transform: "translateX(clamp(-70px,-5.5svw,-45px))" }}>
                <Image src="/images/zeytinyagi/saurani.svg" alt="Saurani"
                  width={190} height={190} style={{ objectFit: "contain", width: "100%", height: "100%" }} />
              </div>
              <div ref={p4InfoRRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(8px,1.2svh,14px)" }}>
                <p className="zy-p4-name">Saurani Klasik</p>
                <a href={CONFIG.ctaLink} target="_blank" rel="noopener noreferrer" className="zy-p4-cta">
                  {CONFIG.ctaMetin}
                </a>
              </div>
            </div>

            {/* ── Faz 4 — Ödül rozetleri: simetrik tek sıra ───── */}
            <div className="zy-odeul-row">
              {CONFIG.zeytinyagi.oduller.map((src, i) => (
                <div
                  key={i}
                  ref={(el) => { odeulRefs.current[i] = el; }}
                  className={`zy-odeul zy-odeul-${i}`}
                >
                  <Image src={src} alt={`Ödül ${i + 1}`}
                    width={138} height={138}
                    style={{ objectFit: "contain", width: "100%", height: "100%" }} />
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
