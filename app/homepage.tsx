"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useModal } from "./components/ModalContext";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuCalendar,
  LuCheck,
  LuChartBar,
  LuChartColumn,
  LuGlobe,
  LuHardHat,
  LuLayoutGrid,
  LuMapPin,
  LuPhone,
  LuStar,
  LuSunMedium,
  LuTicket,
  LuUsers,
  LuWrench,
} from "react-icons/lu";


const GLOBAL_CSS = `
  .gi { font-style: normal; color: inherit; }

  /* ---------- type ---------- */
  .home-hero-title, .h-sec.h-sec, .sc-title, .pc-title, .wc-title, .feat-title, .hp-band-val, .ab-float-val, .ab-badge-val {
    font-family: var(--font-site);
  }
  .serif-it { font-family: var(--font-display); font-style: italic; font-weight: 700; font-size: 1.12em; letter-spacing: 0; }
  .h-sec.h-sec { font-size: clamp(1.25rem, 1.8vw, 1.5rem); font-weight: 700; letter-spacing: -0.02em; color: var(--ink); line-height: 1.25; margin: 0; }
  .h-sec.h-sm { font-size: clamp(1.25rem, 1.7vw, 1.375rem); margin-bottom: 18px; }
  .slabel { display: inline-flex; align-items: center; gap: 8px; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink); margin-bottom: 8px; }
  .slabel::before { content: ""; width: 8px; height: 8px; border-radius: 2px; background: var(--brand); }
  .slabel-light { color: #fff; }
  .slabel-light::before { background: #8FA4F0; }
  .sec-lead { font-size: 0.875rem; line-height: 1.75; color: var(--ink-2); margin: 0; }
  .body-p { font-size: 0.875rem; line-height: 1.75; color: var(--ink-2); margin: 0 0 12px; }

  /* ---------- layout ---------- */
  .hp-sec { padding: 56px var(--gutter); }
  .sec-head { text-align: center; max-width: 820px; margin: 0 auto 32px; }
  .sec-head .sec-lead { margin-top: 12px; }
  .hp-btns { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; margin-top: 20px; }

  /* intro / about split */
  .cg { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; margin-top: 40px; }
  .ab-media { position: relative; border-radius: 20px; overflow: visible; }
  .ab-media img { width: 100%; height: auto; display: block; border-radius: 20px; }
  .ab-float { position: absolute; right: -28px; bottom: 32px; background: #fff; border-radius: 16px; padding: 18px 22px; display: grid; gap: 14px; box-shadow: 0 18px 40px rgba(15,23,42,0.14); border: 1px solid var(--border-site); }
  .ab-float-row { display: flex; align-items: center; gap: 12px; }
  .ab-float-ic { width: 40px; height: 40px; border-radius: 10px; background: var(--brand-tint); color: var(--brand); display: flex; align-items: center; justify-content: center; }
  .ab-float-val { font-size: 1.125rem; font-weight: 700; line-height: 1; color: var(--ink); letter-spacing: -0.02em; }
  .ab-float-lbl { font-size: 0.75rem; color: var(--ink-2); margin-top: 3px; }

  /* stats band */
  .hp-band { display: grid; grid-template-columns: repeat(5, 1fr); }
  .hp-band-item { padding: 4px 24px; border-left: 1px solid rgba(255,255,255,0.14); }
  .hp-band-item:first-child { border-left: none; padding-left: 0; }
  .hp-band-val { font-size: 1.375rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1; font-variant-numeric: tabular-nums; }
  .hp-band-lbl { font-size: 0.8125rem; color: var(--brand-pale); margin-top: 8px; }

  /* round arrow button */
  .circle-btn { flex-shrink: 0; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--border-mid); background: #fff; color: var(--ink); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.25s, color 0.25s, border-color 0.25s, transform 0.25s; }

  /* product cards */
  .pc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .pc { background: #fff; border: 1px solid var(--border-site); border-radius: 20px; padding: 10px; transition: box-shadow 0.3s, border-color 0.3s; }
  .pc-media { height: 240px; border-radius: 14px; background: var(--brand-soft); display: flex; align-items: center; justify-content: center; padding: 26px; overflow: hidden; }
  .pc-media img { max-width: 100%; max-height: 100%; object-fit: contain; display: block; transition: transform 0.5s ease; }
  .pc-body { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 18px 12px 10px; }
  .pc-tag { font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--brand); margin-bottom: 6px; }
  .pc-title { font-size: 0.9375rem; font-weight: 700; letter-spacing: -0.01em; color: var(--ink); margin: 0; line-height: 1.3; }
  .pc:hover { border-color: var(--border-mid); box-shadow: 0 18px 40px rgba(15,23,42,0.08); }
  .pc:hover .pc-media img { transform: scale(1.05); }
  .pc:hover .circle-btn, .sc:hover .circle-btn { background: var(--brand); border-color: var(--brand); color: #fff; transform: rotate(45deg); }

  /* why-choose feature */
  .feat { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
  .feat-panel { background: var(--brand); color: #fff; border-radius: 20px; padding: 32px 34px; display: flex; flex-direction: column; justify-content: center; }
  .feat-title { font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; margin: 0 0 12px; }
  .feat-copy { font-size: 0.9375rem; line-height: 1.7; color: rgba(255,255,255,0.88); margin: 0 0 24px; }
  .feat-sub { font-size: 0.75rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.75); margin-bottom: 12px; }
  .feat-list { list-style: none; margin: 0 0 30px; padding: 0; display: grid; gap: 10px; }
  .feat-list li { display: flex; gap: 10px; align-items: flex-start; font-size: 0.875rem; line-height: 1.5; }
  .feat-list li svg { margin-top: 2px; padding: 2px; border-radius: 50%; background: rgba(255,255,255,0.16); width: 18px; height: 18px; }
  .feat-media { position: relative; min-height: 300px; border-radius: 20px; overflow: hidden; background: var(--brand-soft); }
  .feat-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }

  /* service cards */
  .svc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  @media (max-width:1200px) { .svc-grid { grid-template-columns: repeat(2, 1fr); } }
  .sc { position: relative; display: flex !important; flex-direction: column; background: #fff; border: 1px solid var(--border-site); border-radius: 16px; overflow: hidden; transition: transform 0.45s cubic-bezier(.22,1,.36,1), box-shadow 0.45s, border-color 0.3s; }
  .sc.rv[data-rv="in"]:hover, .sc.rv.in:hover { transform: translateY(-6px); }
  .sc:hover { border-color: var(--border-mid); box-shadow: 0 22px 44px rgba(17,28,78,0.12); }
  .sc-mw { position: relative; }
  .sc-media { position: relative; height: 180px; overflow: hidden; background: var(--brand-soft); }
  .sc-media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(17,28,78,0) 55%, rgba(17,28,78,0.35) 100%); opacity: 0; transition: opacity 0.45s; }
  .sc:hover .sc-media::after { opacity: 1; }
  .sc-img { width: 100%; height: 100%; display: block; transition: transform 0.8s cubic-bezier(.22,1,.36,1); }
  .sc:hover .sc-img { transform: scale(1.07); }
  .sc-line { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--brand); transform: scaleX(0); transform-origin: left; transition: transform 0.5s cubic-bezier(.22,1,.36,1); z-index: 1; }
  .sc:hover .sc-line { transform: scaleX(1); }
  .sc-icon { position: absolute; left: 18px; bottom: -22px; z-index: 2; width: 44px; height: 44px; border-radius: 12px; background: #fff; color: var(--brand); display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px rgba(17,28,78,0.14); border: 1px solid var(--border-site); transition: background 0.35s, color 0.35s, transform 0.45s cubic-bezier(.22,1,.36,1); }
  .sc:hover .sc-icon { background: var(--brand); color: #fff; border-color: var(--brand); transform: translateY(-3px); }
  .sc-body { flex: 1; display: flex; flex-direction: column; padding: 34px 18px 16px; }
  .sc-sub { font-size: 0.65rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-2); line-height: 1.45; min-height: 2.9em; margin-bottom: 6px; }
  .sc-title { font-size: 1.0625rem; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); margin: 0 0 8px; }
  .sc-desc { font-size: 0.8125rem; line-height: 1.65; color: var(--ink-2); margin: 0 0 16px; }
  .sc-foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; padding-top: 12px; border-top: 1px solid var(--border-site); font-size: 0.875rem; font-weight: 600; color: var(--ink); }
  .sc-more { position: relative; }
  .sc-more::after { content: ""; position: absolute; left: 0; bottom: -3px; height: 1.5px; width: 100%; background: currentColor; transform: scaleX(0); transform-origin: left; transition: transform 0.4s cubic-bezier(.22,1,.36,1); }
  .sc:hover .sc-more::after { transform: scaleX(1); }
  .sc .circle-btn { width: 38px; height: 38px; }
  @media (prefers-reduced-motion: reduce) { .sc, .sc-img, .sc-icon, .sc-line, .sc-more::after { transition: none !important; } .sc:hover, .sc:hover .sc-img, .sc:hover .sc-icon { transform: none !important; } }

  /* about */
  .mi { border-radius: 16px; overflow: hidden; background: var(--cream-dark); }
  .mi img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .ab-badge { position: absolute; bottom: -20px; right: -20px; z-index: 3; background: var(--brand); color: #fff; border-radius: 16px; padding: 20px 24px; box-shadow: 0 14px 30px rgba(15,23,42,0.18); border: 4px solid #fff; }
  .ab-badge-val { font-size: 1.875rem; font-weight: 700; line-height: 1; letter-spacing: -0.03em; }
  .ab-badge-lbl { font-size: 0.6875rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 500; color: rgba(255,255,255,0.85); margin-top: 6px; }
  .sp-list { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 20px; margin-top: 26px; }
  .sp-item { display: flex; align-items: center; gap: 10px; font-size: 0.875rem; font-weight: 500; color: var(--ink); }
  .sp-ic { width: 24px; height: 24px; border-radius: 50%; background: var(--brand-tint); color: var(--brand); display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }

  /* advantage cards (dark section) */
  .why-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .wc { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 18px; padding: 30px 28px; transition: background 0.3s, border-color 0.3s; }
  .wc:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.22); }
  .ic-tile { width: 48px; height: 48px; border-radius: 12px; background: var(--brand); color: #fff; display: flex; align-items: center; justify-content: center; margin-bottom: 22px; }
  .wc-title { font-size: 1rem; font-weight: 700; letter-spacing: -0.01em; color: #fff; margin: 0 0 10px; }
  .wc-desc { font-size: 0.875rem; line-height: 1.7; color: var(--brand-pale); margin: 0; }

  /* cta */
  .hp-cta { background: var(--brand); border-radius: 20px; padding: 40px 44px; display: grid; grid-template-columns: 1fr auto; gap: 40px; align-items: center; }
  .hp-cta-actions { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn-ghost-light { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 15px 26px; border-radius: 10px; border: 1.5px solid rgba(255,255,255,0.5); color: #fff; font-size: 0.875rem; font-weight: 600; text-decoration: none; transition: background 0.2s, border-color 0.2s; }
  .btn-ghost-light:hover { background: rgba(255,255,255,0.1); border-color: #fff; }

  /* ---------- tablet ---------- */
  @media (max-width:1100px) {
    .ab-float { right: 16px; }
  }
  @media (max-width:900px) {
    .dn-m { display:none!important; }
    .hg,.sg,.ag,.cg,.pc-grid { grid-template-columns:1fr!important; }
    .mg { grid-template-columns:1fr 1fr!important; grid-template-rows:200px 150px!important; }
    .pg { grid-template-columns:1fr 1fr!important;grid-template-rows:auto!important; }
    .wg, .why-grid { grid-template-columns:1fr 1fr!important; }
    .feat { grid-template-columns: 1fr !important; }
    .hi { display:none!important; }
    .hp-sec { padding: 44px var(--gutter); }
    .sec-head { margin-bottom: 26px; }
    .cg { gap: 28px; margin-top: 28px; }
    .ag { gap: 40px !important; }
    .hp-band { grid-template-columns: repeat(3, 1fr); row-gap: 24px; }
    .hp-band-item:nth-child(4) { border-left: none; padding-left: 0; }
    .hp-cta { grid-template-columns: 1fr; padding: 40px 32px; }
    .feat-panel { padding: 36px 30px; }
    .feat-media { min-height: 280px; }
  }

  /* ---------- phone ---------- */
  @media (max-width:540px) {
    .wg, .why-grid { grid-template-columns:1fr!important; }
    .hp-sec { padding: 36px var(--gutter); }
    .h-sec.h-sec { font-size: 1.25rem; }
    .h-sec.h-sm { font-size: 1.25rem; }
    .hp-band { grid-template-columns: 1fr 1fr; }
    .hp-band-item { border-left: none !important; padding: 0 !important; }
    .hp-band-item:last-child { grid-column: 1 / -1; }
    .ab-float { position: static; margin-top: 14px; grid-template-columns: 1fr 1fr; box-shadow: none; }
    .ab-badge { right: 10px; bottom: 10px; padding: 12px 16px; border-width: 3px; }
    .ab-badge-val { font-size: 1.5rem; }
    .sp-list { grid-template-columns: 1fr; }
    .hp-btns > * { flex: 1 1 100%; }
    .pc-media { height: 210px; }
    .wc { padding: 24px 22px; }
    .feat-panel { padding: 30px 22px; }
    .hp-cta { padding: 32px 22px; border-radius: 18px; }
    .hp-cta-actions > * { flex: 1 1 100%; }
  }
`;

const SERVICES_ICON = <LuLayoutGrid size={16} aria-hidden />;

function useReveal() {
  useEffect(() => {
    const observed = new WeakSet<Element>();

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.dataset.rv = "in";
          obs.unobserve(el);
        });
      },
      { threshold: 0.1 }
    );

    const ensureObserved = (el: HTMLElement) => {
      if (observed.has(el)) return;
      observed.add(el);
      obs.observe(el);
    };

    document.querySelectorAll<HTMLElement>(".rv").forEach(ensureObserved);

    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        m.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.classList.contains("rv")) ensureObserved(n);
          n.querySelectorAll?.<HTMLElement>(".rv").forEach(ensureObserved);
        });
      }
    });

    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      obs.disconnect();
    };
  }, []);
}

function Hero() {
  const { openWAModal } = useModal();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const fade = (d: number): CSSProperties => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "none" : "translateY(28px)",
    transition: `opacity 0.9s cubic-bezier(.22,1,.36,1) ${d}s, transform 0.9s cubic-bezier(.22,1,.36,1) ${d}s`,
  });

  const stats: Array<{ Icon: IconType; val: string; label: string }> = [
    { Icon: LuChartColumn, val: "3150 MW+", label: "Projects Delivered" },
    { Icon: LuWrench, val: "500+", label: "Plants Serviced" },
    { Icon: LuStar, val: "ISO 9001", label: "Certified" },
    { Icon: LuGlobe, val: "Pan India", label: "Coverage" },
  ];

  return (
    <section
      className="home-hero"
      style={{
        minHeight: "50vh",
        backgroundColor: "#000",
        display: "flex",
        alignItems: "center",
        padding: "100px var(--gutter) 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="home-hero-bg"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/hero.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          transform: "scale(1.02)",
          filter: "contrast(1.1) saturate(1.08) brightness(1.03)",
          willChange: "transform",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />
      <div
        className="home-hero-overlay"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(246,248,253,0.92) 0%, rgba(246,248,253,0.72) 48%, rgba(246,248,253,0.12) 74%, rgba(246,248,253,0) 100%)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      <div
        className="hg"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          alignItems: "center",
          width: "100%",
          maxWidth: "none",
          margin: "0 auto",
        }}
      >
        <div style={{ zIndex: 2 }}>
          <h1
            className="home-hero-title"
            style={{
              ...fade(0.22),
              fontSize: "clamp(1.5rem, 1.2vw, 1.875rem)",
              fontWeight: 500,
              color: "var(--ink)",
              lineHeight: 1.2,
              letterSpacing: "-0.015em",
              margin: "0 0 24px",
            }}
          >
            Repair. Engineer. Build. Monitor.
            <br />
            Four Solar Services,{" "}
            <span style={{ color: "var(--brand)", fontWeight: 700, fontStyle: "italic", fontFamily: "serif" }}>One Expert Team.</span>
          </h1>
          <p
            className="home-hero-copy"
            style={{
              ...fade(0.38),
              fontSize: "0.9375rem",
              color: "var(--ink-2)",
              lineHeight: 1.82,
              maxWidth: 680,
              margin: "0 0 24px",
            }}
          >
            Sunce Renewables designs, builds, maintains and monitors solar plants
            across India — solar inverter repair and AMC; solar, substation and
            transmission line design with PMC; solar EPC; and IoT
            &amp; SCADA monitoring, all from a single expert team.
          </p>
          <div className="home-hero-svc" style={fade(0.45)}>
            {HERO_SERVICES.map((h, i) => (
              <Link key={h.href} href={h.href} className="home-hero-svc-item">
                <span className="home-hero-svc-no">0{i + 1}</span>
                <span>
                  <span className="home-hero-svc-title">{h.title}</span>
                  <span className="home-hero-svc-sub">{h.sub}</span>
                </span>
              </Link>
            ))}
          </div>
          <div
            className="home-hero-actions"
            style={{
              ...fade(0.52),
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              marginBottom: 36,
            }}
          >
            <Link href="/services" className="btn-choco">
              {SERVICES_ICON} Our Services
            </Link>
            <button onClick={openWAModal} className="btn-dark">
              Get a Free Quote <LuArrowRight size={16} style={{ verticalAlign: "-3px" }} aria-hidden />
            </button>
          </div>
          <div
            className="home-stats-card"
            style={{
              ...fade(0.66),
              background: "#fff",
              border: "1px solid var(--border-site)",
              borderRadius: 18,
              padding: "22px 0",
              boxShadow: "0 18px 40px rgba(15,23,42,0.10)",
            }}
          >
            <div
              className="sb-inner"
              style={{ display: "flex", justifyContent: "space-around" }}
            >
              {stats.map((s, i, arr) => (
                <div
                  key={i}
                  className="sb-item"
                  style={{
                    flex: 1,
                    textAlign: "center",
                    borderRight:
                      i < arr.length - 1 ? "1px solid var(--border-site)" : "none",
                    padding: "4px 10px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginBottom: 6,
                      color: "var(--brand)",
                    }}
                  >
                    <s.Icon size={18} />
                  </div>
                  <div
                    className="hp-band-val"
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      color: "var(--ink)",
                      lineHeight: 1.2,
                    }}
                  >
                    {s.val}
                  </div>
                  <div
                    style={{
                      fontSize: "0.6875rem",
                      color: "var(--ink-2)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginTop: 4,
                      fontWeight: 500,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const HERO_SERVICES = [
  { title: "Solar Inverter Repair", sub: "AMC · PCB Repair", href: "/services/solar-inverter" },
  { title: "Design & PMC", sub: "Solar · Substation · TL", href: "/services/design-pmc" },
  { title: "EPC", sub: "Rooftop to utility scale", href: "/services/epc" },
  { title: "IoT & SCADA", sub: "Real-time monitoring", href: "/services/iot-scada" },
];

function CuttingEdgeIntro() {
  return (
    <section className="hp-sec" style={{ background: "#fff" }}>
      <div className="rv sec-head">
        <div>
          <span className="slabel">End-to-End Solar Services</span>
          <h2 className="h-sec">
            One Partner Across the <span className="serif-it">Solar Project Lifecycle</span>
          </h2>
        </div>
        <p className="sec-lead">
          From the first design drawing to years of reliable generation, Sunce
          covers four service lines: <strong>Solar Inverter Repair</strong>{" "}and
          AMC; <strong>Design &amp; PMC</strong>{" "}for solar plants, substations up
          to 400 kV and transmission lines up to 765 kV; <strong>EPC</strong>{" "}from
          rooftops to utility-scale plants; and <strong>IoT &amp; SCADA</strong>{" "}monitoring with our own SNet
          devices. Project owners, EPC firms and lenders across India rely on us
          for engineering they can build on and plants that keep performing.
        </p>
      </div>

      <div className="cg">
        <div className="rv ab-media">
          <img
            src="/findmoreaboutus.webp"
            alt="Find out more about us"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
          <div className="ab-float">
            <div className="ab-float-row">
              <span className="ab-float-ic"><LuUsers size={18} aria-hidden /></span>
              <div>
                <div className="ab-float-val">350+</div>
                <div className="ab-float-lbl">Skilled professionals</div>
              </div>
            </div>
            <div className="ab-float-row">
              <span className="ab-float-ic"><LuCalendar size={18} aria-hidden /></span>
              <div>
                <div className="ab-float-val">2016</div>
                <div className="ab-float-lbl">Established</div>
              </div>
            </div>
          </div>
        </div>

        <div className="rv">
          <span className="slabel">Get to know us</span>
          <h3 className="h-sec h-sm">Find Out More About Us</h3>
          <p className="body-p">
            At Sunce, established in 2016 by three visionary technocrats, we
            believe in redefining the way businesses and products are developed.
            Our unique approach focuses on a market-pull orientation rather than
            a technology-push model. By gaining in-depth market insights before
            creating technology solutions, we ensure customer satisfaction and
            market readiness for our products.
          </p>
          <p className="body-p">
            Whether it&apos;s engineering a new solar plant or substation,
            managing a project through construction and commissioning, repairing
            an inverter breakdown, or monitoring a running plant in real time,
            our services are tailored to meet market demands effectively.
          </p>
          <p className="body-p">
            Our commercial mindset drives our mission at Sunce. We bring together
            entrepreneurial thinkers with exceptional technical expertise and
            business acumen. With over 350 skilled professionals, we&apos;ve
            developed comprehensive capabilities in product development and
            business growth.
          </p>
          <div className="hp-btns">
            <Link href="/about" className="btn-choco">Explore Now</Link>
            <Link href="/login" className="btn-dark">Log In</Link>
            <Link href="/signup" className="btn-dark">
              Raise a Ticket <LuArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const PRODUCT_CARDS = [
  { title: "SNet Portable String Monitoring", img: "/1.png" },
  { title: "SNet Lora", img: "/2.png" },
  { title: "SNet IoT Gateway", img: "/3.png" },
] as const;

/** Counts a stat like "500 MW+" up from 0 the first time it scrolls into view. */
function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  // Server render and no-JS show the final number; the count starts after mount.
  const [n, setN] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setN(0);
    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setN(Math.round(eased * target));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{n}{suffix}</span>
    </span>
  );
}

const BAND_STATS = [
  { val: "15+", label: "Team Experience" },
  { val: "500 MW+", label: "Utility Size Capacity" },
  { val: "200 MW+", label: "Rooftop Capacity" },
  { val: "40+", label: "Customer Service Base" },
  { val: "25+", label: "Team Size" },
];

function ProductsShowcase() {
  const { openWAModal } = useModal();

  return (
    <section id="products" style={{ background: "#fff" }}>
      <div style={{ background: "var(--brand-navy)", color: "#fff" }}>
        <div className="rv hp-band" style={{ padding: "34px var(--gutter)" }}>
          {BAND_STATS.map((s) => (
            <div key={s.label} className="hp-band-item">
              <div className="hp-band-val"><CountUp value={s.val} /></div>
              <div className="hp-band-lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hp-sec">
        <div className="rv sec-head">
          <div>
            <span className="slabel">Latest Products</span>
            <h2 className="h-sec">Our Products &amp; Services</h2>
          </div>
          <p className="sec-lead">
            SNet monitoring hardware developed in-house, backed by the same team
            that designs, builds and maintains your plant.
          </p>
        </div>

        <div className="sg pc-grid">
          {PRODUCT_CARDS.map((p, i) => (
            <div key={p.title} className="rv pc" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="pc-media">
                <img
                  src={p.img}
                  alt={p.title}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <div className="pc-body">
                <div>
                  <div className="pc-tag">SNet Series</div>
                  <h3 className="pc-title">{p.title}</h3>
                </div>
                <button type="button" onClick={openWAModal} className="circle-btn" aria-label={`Enquire about ${p.title}`}>
                  <LuArrowUpRight size={18} aria-hidden />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="wg feat">
          <div className="rv feat-panel">
            <span className="slabel slabel-light">Why choose us</span>
            <h3 className="feat-title">Design, Build, Maintain &amp; Monitor</h3>
            <p className="feat-copy">
              One accountable team for the whole life of your solar asset — ISO 9001 certified, with 3150 MW+ of projects delivered.
            </p>
            <div className="feat-sub">Our Service Lines</div>
            <ul className="feat-list">
              <li><LuCheck size={16} aria-hidden /> Solar inverter repair &amp; AMC — all makes, out of warranty</li>
              <li><LuCheck size={16} aria-hidden /> Solar, substation &amp; transmission line design, PMC &amp; LIE</li>
              <li><LuCheck size={16} aria-hidden /> Solar EPC — rooftop to utility scale</li>
              <li><LuCheck size={16} aria-hidden /> IoT &amp; SCADA plant monitoring</li>
            </ul>
            <button type="button" onClick={openWAModal} className="btn-light" style={{ alignSelf: "flex-start", fontWeight: 600 }}>
              Contact Us <LuArrowRight size={16} aria-hidden />
            </button>
          </div>

          <div className="rv feat-media">
            <img
              src="/4.webp"
              alt="Sunce Renewables team at work"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  const items = [
    "Solar Inverter Repair & AMC",
    "PCB Card-Level Diagnostics",
    "Out-of-Warranty Services",
    "Operation & Maintenance",
    "Solar & Substation Design",
    "Transmission Line Design",
    "Solar EPC",
    "Lender's Independent Engineering",
    "IoT & SCADA Monitoring",
    "Remote Plant Monitoring",
    "Project Management (PMC)",
    "Pan India Coverage",
  ];

  return (
    <div style={{ background: "var(--brand-navy)", padding: "16px var(--gutter)" }}>
      <div className="tk-grid">
        {items.map((item) => (
          <div key={item} className="tk-cell">
            <LuSunMedium size={14} aria-hidden />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const SERVICES: Array<{
  Icon: IconType;
  title: string;
  sub: string;
  desc: string;
  img: string;
  href: string;
  tag: string | null;
  fit?: "cover" | "contain";
  pos?: string;
}> = [
  {
    Icon: LuWrench,
    title: "Solar Inverter Repair",
    sub: "Repair · Maintenance & AMC",
    desc: "Component-level repair for all major brands, preventive maintenance and AMCs — we restore inverters that others would replace.",
    img: "/design.png.webp",
    href: "/services/solar-inverter",
    tag: null,
    fit: "cover",
    pos: "center",
  },
  {
    Icon: LuChartColumn,
    title: "Design & PMC",
    sub: "Solar · Substation · Transmission Line",
    desc: "IEC / IS compliant design engineering and independent project management — from DPR through construction supervision to commissioning.",
    img: "/sunce1.jpeg",
    href: "/services/design-pmc",
    tag: null,
    fit: "cover",
    pos: "center",
  },
  {
    Icon: LuHardHat,
    title: "EPC",
    sub: "Engineering · Procurement · Construction",
    desc: "End-to-end solar EPC under one contract — from 1 MW rooftops to 500 MW+ ground-mount plants, through testing and commissioning.",
    img: "/sunce4.jpg",
    href: "/services/epc",
    tag: null,
    fit: "cover",
    pos: "center",
  },
  {
    Icon: LuChartBar,
    title: "IoT & SCADA",
    sub: "Real-Time Plant Monitoring",
    desc: "Inverter and string-level monitoring with our own SNet devices, live dashboards and automated alerts — full plant visibility from anywhere.",
    img: "/sunce2.jpg",
    href: "/services/iot-scada",
    tag: null,
    fit: "cover",
    pos: "center 35%",
  },
];

function Services() {
  return (
    <section id="services" className="hp-sec" style={{ background: "var(--brand-mist)" }}>
      <div className="rv sec-head">
        <div>
          <span className="slabel">What We Do</span>
          <h2 className="h-sec">Complete Solar Energy Services</h2>
        </div>
        <p className="sec-lead">
          Four focused service lines, one engineering team — covering every
          stage from design and construction to repair and live monitoring.
        </p>
      </div>
      <div className="sg svc-grid">
        {SERVICES.map((s, i) => (
          <Link key={s.href} href={s.href} className="rv sc" style={{ transitionDelay: `${i * 0.09}s`, textDecoration: "none" }}>
            <div className="sc-mw">
            <div className="sc-media">
              <img
                className="sc-img"
                src={s.img}
                alt={s.title}
                style={{
                  objectFit: s.fit ?? "cover",
                  objectPosition: s.pos ?? "center",
                }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <span className="sc-line" aria-hidden />
            </div>
            <span className="sc-icon"><s.Icon size={20} /></span>
            </div>
            <div className="sc-body">
              <div className="sc-sub">{s.sub}</div>
              <h3 className="sc-title">{s.title}</h3>
              <p className="sc-desc">{s.desc}</p>
              <div className="sc-foot">
                <span className="sc-more">Learn more</span>
                <span className="circle-btn"><LuArrowUpRight size={17} aria-hidden /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function About() {
  const sp = ["Solar Inverter Repair & AMC", "Plant Maintenance", "Solar & Substation Design & PMC", "Solar EPC", "IoT & SCADA Monitoring", "Pan India Coverage"];
  return (
    <section className="hp-sec" style={{ background: "#fff" }}>
      <div className="ag" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "72px", alignItems: "center" }}>
        <div className="rv mg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "250px 200px", gap: 14, position: "relative" }}>
          <div className="mi" style={{ gridRow: "1/3" }}><img src="/sunce2.jpg" alt="Sunce Renewables team in Noida" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} /></div>
          <div className="mi"><img src="/sunce4.jpg" alt="Sunce Renewables solar project work" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} /></div>
          <div className="mi"><img src="/sunce1.jpeg" alt="Rooftop solar plant maintained by Sunce Renewables" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} /></div>
          <div className="ab-badge">
            <div className="ab-badge-val">7+</div>
            <div className="ab-badge-lbl">Years of<br />Excellence</div>
          </div>
        </div>
        <div className="rv" style={{ transitionDelay: "0.15s" }}>
          <span className="slabel">Who We Are</span>
          <h2 className="h-sec" style={{ marginBottom: 20 }}>Powering India&apos;s Clean Energy Future</h2>
          <p className="body-p">Founded in 2017, Sunce Renewables Pvt. Ltd. is headquartered in Sector 63, NOIDA. We provide innovative products and service solutions — delivering expert consultancy from project conception all the way to commissioning.</p>
          <p className="body-p">Our engineers design solar plants, substations and transmission lines, build them through EPC, manage projects through PMC, keep running plants healthy with PCB-level inverter repair and maintenance, and give owners full visibility through IoT &amp; SCADA monitoring.</p>
          <div className="sp-list">
            {sp.map((item) => (
              <div key={item} className="sp-item">
                <span className="sp-ic"><LuCheck size={14} aria-hidden /></span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY: Array<{ Icon: IconType; title: string; desc: string }> = [
  { Icon: LuWrench, title: "Card-Level PCB Repair", desc: "Deep component diagnostics most providers skip. We repair what others replace." },
  { Icon: LuChartColumn, title: "Standards-Compliant Design", desc: "IEC / IS compliant engineering for solar plants, substations up to 400 kV and lines up to 765 kV." },
  { Icon: LuStar, title: "Independent PMC & LIE", desc: "Unbiased project management and lender's engineering, with 3150 MW+ of project exposure." },
  { Icon: LuChartBar, title: "IoT-Enabled SCADA", desc: "Our own SNet devices and live dashboards maximising plant uptime and ROI." },
  { Icon: LuGlobe, title: "Pan India Reach", desc: "Remote monitoring + nationwide field teams for rapid on-site support." },
  { Icon: LuTicket, title: "Single-Partner Approach", desc: "Design to decommission — one team, one point of contact, zero gaps." },
];

function WhyUs() {
  return (
    <section className="hp-sec" style={{ background: "var(--brand-navy)" }}>
      <div className="rv sec-head">
        <div>
          <span className="slabel slabel-light">Why Sunce</span>
          <h2 className="h-sec" style={{ color: "#fff" }}>The Sunce Advantage</h2>
        </div>
        <p className="sec-lead" style={{ color: "var(--brand-pale)" }}>
          What project owners, EPC firms and lenders get when they work with a
          single, accountable engineering partner.
        </p>
      </div>
      <div className="wg why-grid">
        {WHY.map((w, i) => (
          <div key={w.title} className="rv wc" style={{ transitionDelay: `${i * 0.07}s` }}>
            <div className="ic-tile"><w.Icon size={22} /></div>
            <h3 className="wc-title">{w.title}</h3>
            <p className="wc-desc">{w.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const IMGS: Array<{
    src: string;
    label: string;
    fit?: "cover" | "contain";
    pos?: string;
  }> = [
    { src: "/sunce1.jpeg", label: "Inverter PCB Repair Lab" },
    { src: "/sunce2.jpg", label: "Solar Farm Maintenance" },
    { src: "/sunce4.jpg", label: "SCADA Control Room" },
    {
      src: "/design.png.webp",
      label: "Rooftop Installation",
      fit: "contain",
      pos: "center",
    },
  ];
  return (
    <section style={{ background: "var(--cream)", padding: "64px var(--gutter)" }}>
      <div className="rv" style={{ marginBottom: 36 }}>
        <span className="slabel">Our Work</span>
        <h2 className="h-sec">Projects &amp; Installations</h2>
      </div>
      <div className="pg" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "270px 270px", gap: 16 }}>
        <div className="rv mi" style={{ gridRow: "1/3", position: "relative" }}>
          <img src={IMGS[0].src} alt={IMGS[0].label} style={{ width: "100%", height: "100%", objectFit: IMGS[0].fit ?? "cover", objectPosition: IMGS[0].pos ?? "center" }} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(20,27,52,0.65), transparent)", padding: "20px 18px 15px", borderRadius: "0 0 14px 14px" }}><span style={{ fontSize: "0.6875rem", color: "var(--cream)", fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase" }}>{IMGS[0].label}</span></div>
        </div>
        {IMGS.slice(1, 3).map((img, i) => (
          <div key={i} className="rv mi" style={{ position: "relative", transitionDelay: `${(i + 1) * 0.1}s` }}>
            <img src={img.src} alt={img.label} style={{ width: "100%", height: "100%", objectFit: img.fit ?? "cover", objectPosition: img.pos ?? "center" }} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(20,27,52,0.65), transparent)", padding: "16px 14px 12px", borderRadius: "0 0 14px 14px" }}><span style={{ fontSize: "0.6875rem", color: "var(--cream)", fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase" }}>{img.label}</span></div>
          </div>
        ))}
        <div className="rv mi" style={{ gridColumn: "2/4", position: "relative", transitionDelay: "0.3s" }}>
          <img src={IMGS[3].src} alt={IMGS[3].label} style={{ width: "100%", height: "100%", objectFit: IMGS[3].fit ?? "cover", objectPosition: IMGS[3].pos ?? "center" }} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(20,27,52,0.65), transparent)", padding: "16px 14px 12px", borderRadius: "0 0 14px 14px" }}><span style={{ fontSize: "0.6875rem", color: "var(--cream)", fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase" }}>{IMGS[3].label}</span></div>
        </div>
      </div>
    </section>
  );
}




function CTA() {
  const { openWAModal } = useModal();
  return (
    <section className="hp-sec" style={{ background: "#fff" }}>
      <div className="rv hp-cta">
        <div>
          <span className="slabel slabel-light">Free Consultation</span>
          <h2 className="h-sec" style={{ color: "#fff", marginBottom: 12 }}>Ready to get started?</h2>
          <p style={{ color: "var(--brand-pale)", fontSize: "0.9375rem", lineHeight: 1.7, maxWidth: 560 }}>
            Contact our expert team today for a free consultation and quote for inverter service, design &amp; PMC, EPC, or SCADA monitoring.
          </p>
        </div>
        <div className="hp-cta-actions">
          <button onClick={openWAModal} className="btn-light" style={{ padding: "15px 30px", fontWeight: 600 }}>
            Contact Us Now <LuArrowRight size={16} aria-hidden />
          </button>
          <Link href="/services" className="btn-ghost-light">Explore Services</Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  useReveal();

  return (
    <main>
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />
      <Hero />
      <Ticker />
      <CuttingEdgeIntro />
      <Services />
      <ProductsShowcase />
      <About />
      <WhyUs />
      <CTA />
    </main>
  );
}
