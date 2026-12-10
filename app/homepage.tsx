"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useModal } from "./components/ModalContext";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuChartBar,
  LuChartColumn,
  LuGlobe,
  LuLayoutGrid,
  LuMapPin,
  LuPhone,
  LuStar,
  LuSunMedium,
  LuTicket,
  LuWrench,
} from "react-icons/lu";


const GLOBAL_CSS = `
  .gi { font-style: normal; color: inherit; }
  .slabel { display: block; font-size: 0.75rem; font-weight: 400; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 12px; }
  .sc { background: #fff; border: 1px solid var(--border-site); border-radius: 14px; overflow: hidden; transition: transform 0.4s cubic-bezier(.22,1,.36,1), box-shadow 0.4s; }
  .sc:hover { transform: translateY(-8px); box-shadow: 0 20px 45px rgba(20,27,52,0.1); }
  .sc-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s cubic-bezier(.22,1,.36,1); }
  .sc:hover .sc-img { transform: scale(1.06); }
  .mi { border-radius: 14px; overflow: hidden; border: 1px solid var(--border-site); background: var(--cream-dark); }
  .mi img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s cubic-bezier(.22,1,.36,1); }
  .mi:hover img { transform: scale(1.05); }
  .wc { background: #fff; border: 1px solid var(--border-site); border-radius: 14px; padding: 32px 28px; transition: all 0.3s; }
  .wc:hover { border-color: var(--gold-warm); transform: translateY(-4px); box-shadow: 0 12px 30px rgba(20,27,52,0.06); }

  @media (max-width:900px) {
    .dn-m { display:none!important; }
    .hg,.sg,.ag,.cg { grid-template-columns:1fr!important; }
    .mg { grid-template-columns:1fr 1fr!important;grid-template-rows:auto!important; }
    .pg { grid-template-columns:1fr 1fr!important;grid-template-rows:auto!important; }
    .wg { grid-template-columns:1fr 1fr!important; }
    .hi { display:none!important; }
    .mb { padding:28px 20px; }
  }
  @media (max-width:540px) {
    .wg { grid-template-columns:1fr!important; }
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
          <div style={fade(0.08)}>
            <h1 className="slabel" style={{ margin: "0 0 12px" }}>
              Solar Inverter Repair · Design, EPC &amp; PMC · IoT &amp; SCADA Services
            </h1>
          </div>
          <p
            className="home-hero-title"
            style={{
              ...fade(0.22),
              fontSize: "clamp(1.5rem, 2.2vw, 1.75rem)",
              fontWeight: 400,
              color: "var(--ink)",
              lineHeight: 1.15,
              margin: "0 0 24px",
            }}
          >
            Repair. Engineer. Monitor.
            <br />
            Three Solar Services, One Expert Team.
          </p>
          <p
            className="home-hero-copy"
            style={{
              ...fade(0.38),
              fontSize: "0.9375rem",
              color: "var(--ink-2)",
              lineHeight: 1.82,
              maxWidth: "70vw",
              margin: "0 0 20px",
            }}
          >
            Sunce Renewables designs, builds, maintains and monitors solar plants
            across India — solar inverter repair, AMC &amp; O&amp;M; solar,
            substation and transmission line design with EPC &amp; PMC; and IoT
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
              padding: "16px 0",
              boxShadow: "0 4px 24px rgba(20,27,52,0.07)",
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
                      opacity: 0.85,
                    }}
                  >
                    <s.Icon size={16} />
                  </div>
                  <div
                    style={{
                      fontSize: "1.125rem",
                      fontWeight: 400,
                      color: "var(--ink)",
                      lineHeight: 1.1,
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
                      marginTop: 2,
                      fontWeight: 400,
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
  { title: "Solar Inverter", sub: "Repair · AMC · O&M", href: "/services/solar-inverter" },
  { title: "Design, EPC & PMC", sub: "Solar · Substation · TL", href: "/services/design-epc-pmc" },
  { title: "IoT & SCADA", sub: "Real-time monitoring", href: "/services/iot-scada" },
];

function CuttingEdgeIntro() {
  const navy = "var(--brand)";

  return (
    <section style={{ background: "#fff", padding: "40px var(--gutter) 0", overflow: "hidden" }}>
      <div className="rv" style={{ margin: "0 auto", textAlign: "center" }}>
        <h2
          style={{
            fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)",
            fontWeight: 400,
            color: "#000",
            lineHeight: 1.2,
            margin: "0 auto",
          }}
        >
          One Partner Across the Solar Project Lifecycle
        </h2>
        <p
          style={{
            margin: "18px auto 0",
            maxWidth: 980,
            fontSize: "0.875rem",
            lineHeight: 1.9,
            color: "var(--ink-2)",
          }}
        >
          From the first design drawing to years of reliable generation, Sunce
          covers three service lines: <strong>Solar Inverter</strong>{" "}repair,
          AMC and plant O&amp;M; <strong>Design, EPC &amp; PMC</strong>{" "}for solar
          plants, substations up to 400 kV and transmission lines up to 765 kV;
          and <strong>IoT &amp; SCADA</strong>{" "}monitoring with our own SNet
          devices. Project owners, EPC firms and lenders across India rely on us
          for engineering they can build on and plants that keep performing.
        </p>
      </div>

      <div
        className="cg"
        style={{
          display: "grid",
          gridTemplateColumns: "1.08fr 0.92fr",
          gap: "70px",
          alignItems: "start",
          maxWidth: "none",
          margin: "70px auto 0",
          paddingBottom: 96,
        }}
      >
        <div className="rv" style={{ position: "relative" }}>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-76px",
              top: "-6px",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              fontWeight: 400,
              fontSize: "clamp(4.2rem, 6vw, 6.2rem)",
              letterSpacing: "0.14em",
              color: "rgba(20,27,52,0.06)",
              userSelect: "none",
              pointerEvents: "none",
              lineHeight: 1,
            }}
          >
            SUNCE
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 0,
              overflow: "hidden",
              boxShadow: "0 18px 55px rgba(20,27,52,0.12)",
              border: "1px solid rgba(20,27,52,0.08)",
            }}
          >
            <img
              src="/findmoreaboutus.webp"
              alt="Find out more about us"
              style={{ width: "100%", height: "auto", display: "block" }}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <div style={{ height: 10, background: navy }} />
          </div>
        </div>

        <div className="rv" style={{ paddingTop: 10 }}>
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 400,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--ink)",
              marginBottom: 10,
            }}
          >
            Get to know us
          </div>
          <h3
            style={{
              fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: "var(--ink)",
              lineHeight: 1.35,
              margin: "0 0 16px",
            }}
          >
            Find Out More About Us
          </h3>
          <p style={{ fontSize: "0.875rem", color: "var(--ink-2)", lineHeight: 1.9, marginBottom: 18 }}>
            At Sunce, established in 2016 by three visionary technocrats, we
            believe in redefining the way businesses and products are developed.
            Our unique approach focuses on a market-pull orientation rather than
            a technology-push model. By gaining in-depth market insights before
            creating technology solutions, we ensure customer satisfaction and
            market readiness for our products.
          </p>
          <p style={{ fontSize: "0.875rem", color: "var(--ink-2)", lineHeight: 1.9, marginBottom: 26 }}>
            Whether it&apos;s engineering a new solar plant or substation,
            managing a project through construction and commissioning, repairing
            an inverter breakdown, or monitoring a running plant in real time,
            our services are tailored to meet market demands effectively.
          </p>
          <p style={{ fontSize: "0.875rem", color: "var(--ink-2)", lineHeight: 1.9, marginBottom: 26 }}>
            Our commercial mindset drives our mission at Sunce. We bring together
            entrepreneurial thinkers with exceptional technical expertise and
            business acumen. With over 350 skilled professionals, we&apos;ve
            developed comprehensive capabilities in product development and
            business growth.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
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

type ProductCardItem = (typeof PRODUCT_CARDS)[number];

function ProductsShowcaseCard({
  item,
  variant,
  onClick,
  navy,
}: {
  item: ProductCardItem;
  variant: "left" | "center" | "right";
  onClick: () => void;
  navy: string;
}) {
  const isCenter = variant === "center";
  return (
    <button
      type="button"
      onClick={onClick}
      className="rv"
      aria-label={isCenter ? item.title : `Focus ${item.title}`}
      style={{
        width: "100%",
        display: "block",
        border: "none",
        padding: 0,
        background: "transparent",
        color: "inherit",
        textAlign: "left",
        cursor: isCenter ? "default" : "pointer",
      }}
    >
      <div
        style={{
          borderRadius: 0,
          overflow: "hidden",
          border: isCenter ? "none" : "1px solid rgba(35,62,153,0.12)",
          background: isCenter ? navy : "var(--brand-mist)",
          boxShadow: isCenter
            ? "0 26px 70px rgba(35,62,153,0.28)"
            : "0 14px 40px rgba(20,27,52,0.10)",
          transform: isCenter ? "translateY(-6px)" : "none",
          transition: "transform 0.25s ease, box-shadow 0.25s ease",
        }}
      >
        <div
          style={{
            height: 210,
            padding: 16,
            boxSizing: "border-box",
            overflow: "hidden",
            background: "#fff",
            margin: isCenter ? "28px 28px 0" : "22px 22px 0",
            border: "1px solid rgba(20,27,52,0.08)",
          }}
        >
          <img
            src={item.img}
            alt={item.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
            }}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
        <div
          style={{
            padding: isCenter ? "18px 28px 24px" : "16px 22px 22px",
            color: isCenter ? "#fff" : "var(--ink)",
            minHeight: 66,
            display: "flex",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 400,
              letterSpacing: "0.02em",
              opacity: isCenter ? 0.95 : 0.78,
            }}
          >
            {item.title}
          </div>
        </div>
      </div>
    </button>
  );
}

function ProductsShowcase() {
  const { openWAModal } = useModal();
  const products = PRODUCT_CARDS;

  const [active, setActive] = useState(1);
  const len = products.length;
  const prev = (active - 1 + len) % len;
  const next = (active + 1) % len;

  const navy = "var(--brand)";

  return (
    <section
      id="products"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #ffffff 44%, var(--brand-mist) 100%)",
        padding: "0 0 56px",
      }}
    >
      <div
        style={{
          background: "linear-gradient(180deg, var(--brand-deep) 0%, #0b1433 100%)",
          color: "#fff",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="rv"
          style={{
            maxWidth: "none",
            margin: "0 auto",
            padding: "22px var(--gutter)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 0,
          }}
        >
          {[
            { val: "15+", label: "Team Experience" },
            { val: "500 MW+", label: "Utility Size Capacity" },
            { val: "200 MW+", label: "Rooftop Capacity" },
            { val: "40+", label: "Customer Service Base" },
            { val: "25+", label: "Team Size" },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                borderRight:
                  i < 4 ? "1px solid rgba(255,255,255,0.14)" : "none",
                padding: "4px 10px",
              }}
            >
              <div style={{ fontSize: "1.125rem", fontWeight: 400, letterSpacing: "-0.01em" }}>
                {s.val}
              </div>
              <div
                style={{
                  fontSize: "0.6875rem",
                  opacity: 0.7,
                  marginTop: 3,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  fontWeight: 400,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ margin: "0 auto", padding: "56px var(--gutter) 0" }}>
        <div className="rv" style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: "0.6875rem",
              fontWeight: 400,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--ink-2)",
              marginBottom: 10,
            }}
          >
            Latest Products
          </div>
          <h2
            style={{
              fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)",
              fontWeight: 400,
              color: "var(--ink)",
              lineHeight: 1.2,
              margin: "0 0 34px",
            }}
          >
            Our Products &amp; Services
          </h2>
        </div>

        <div
          className="rv sg"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.1fr 1fr",
            gap: 26,
            alignItems: "stretch",
          }}
        >
          <ProductsShowcaseCard
            item={products[prev]}
            variant="left"
            onClick={() => setActive(prev)}
            navy={navy}
          />
          <ProductsShowcaseCard
            item={products[active]}
            variant="center"
            onClick={() => setActive(active)}
            navy={navy}
          />
          <ProductsShowcaseCard
            item={products[next]}
            variant="right"
            onClick={() => setActive(next)}
            navy={navy}
          />
        </div>

        <div
          className="wg"
          style={{
            marginTop: 48,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            alignItems: "stretch",
          }}
        >
          <div
            className="rv"
            style={{
              background: navy,
              color: "#fff",
              padding: "28px 30px",
              boxShadow: "0 12px 32px rgba(35,62,153,0.18)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: "0.6875rem", fontWeight: 400, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.85 }}>
              Why choose us
            </div>
            <h3 style={{ margin: "10px 0 8px", fontSize: "0.9375rem", fontWeight: 400, lineHeight: 1.35 }}>
              Design, Build, Maintain &amp; Monitor
            </h3>
            <p style={{ margin: "0 0 18px", opacity: 0.9, fontSize: "0.8125rem", lineHeight: 1.75 }}>
              One accountable team for the whole life of your solar asset — ISO 9001 certified, with 3150 MW+ of projects delivered.
            </p>
            <div style={{ marginTop: 16, fontSize: "0.75rem", fontWeight: 400, opacity: 0.95 }}>
              Our Service Lines:
            </div>
            <ul style={{ margin: "10px 0 22px 18px", padding: 0, lineHeight: 1.85, opacity: 0.9, fontSize: "0.75rem" }}>
              <li>Solar inverter repair, AMC &amp; O&amp;M — all makes, out of warranty</li>
              <li>Solar, substation &amp; transmission line design</li>
              <li>EPC, PMC &amp; Lender&apos;s Independent Engineering</li>
              <li>IoT &amp; SCADA plant monitoring</li>
            </ul>
            <button
              type="button"
              onClick={openWAModal}
              style={{
                alignSelf: "flex-start",
                background: "#fff",
                color: "var(--brand)",
                border: "none",
                borderRadius: 8,
                padding: "10px 18px",
                fontWeight: 400,
                fontSize: "0.75rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Contact Us
            </button>
          </div>

	          <div className="rv" style={{ display: "flex" }}>
            <div
              style={{
                width: "100%",
                minHeight: 260,
                position: "relative",
                background: "#fff",
                border: "1px solid rgba(20,27,52,0.1)",
                boxShadow: "0 12px 32px rgba(20,27,52,0.10)",
                overflow: "hidden",
              }}
            >
	              <img
	                src="/4.webp"
	                alt="Sunce Renewables team at work"
	                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }}
	                onError={(e) => {
	                  (e.currentTarget as HTMLImageElement).style.display = "none";
	                }}
	              />
	            </div>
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
    "EPC & PMC",
    "Lender's Independent Engineering",
    "IoT & SCADA Monitoring",
    "Remote Plant Monitoring",
    "IoT Solutions",
    "Pan India Coverage",
  ];

  return (
    <div style={{ background: "var(--brand-deep)", padding: "16px var(--gutter)" }}>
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
    title: "Solar Inverter",
    sub: "Repair · Maintenance & AMC · O&M",
    desc: "Component-level repair for all major brands, preventive maintenance, AMCs and complete plant O&M — we restore inverters that others would replace.",
    img: "/design.png.webp",
    href: "/services/solar-inverter",
    tag: null,
    fit: "contain",
    pos: "center",
  },
  {
    Icon: LuChartColumn,
    title: "Design, EPC & PMC",
    sub: "Solar · Substation · Transmission Line",
    desc: "IEC / IS compliant design engineering, EPC and independent project management — from DPR through construction supervision to commissioning.",
    img: "/sunce1.jpeg",
    href: "/services/design-epc-pmc",
    tag: null,
    fit: "contain",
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
    <section id="services" style={{ background: "var(--cream-mid)", padding: "64px var(--gutter)" }}>
      <div className="rv" style={{ textAlign: "center", marginBottom: 36 }}>
        <span className="slabel">What We Do</span>
        <h2
          style={{
            fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)",
            fontWeight: 400,
            color: "var(--ink)",
            lineHeight: 1.2,
          }}
        >
          Complete Solar Energy Services
        </h2>
      </div>
      <div className="sg" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
        {SERVICES.map((s, i) => (
          <Link key={i} href={s.href} className="rv sc" style={{ transitionDelay: `${i * 0.09}s`, display: "block", textDecoration: "none" }}>
            <div style={{ height: "clamp(190px, 22vw, 240px)", overflow: "hidden", background: "var(--cream-dark)", position: "relative" }}>
              <img
                className={`sc-img ${s.fit === "contain" ? "contain" : ""}`}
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
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,27,52,0.35) 0%, transparent 55%)" }} />
              <div style={{ position: "absolute", top: 14, left: 14, background: "rgba(246,248,253,0.88)", backdropFilter: "blur(6px)", border: "1px solid var(--border-mid)", borderRadius: 9, padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ink)" }}>
                <s.Icon size={18} />
              </div>
              {s.tag && <div style={{ position: "absolute", top: 14, right: 14, background: "var(--gold-warm)", color: "var(--ink)", padding: "3px 11px", borderRadius: 50, fontSize: "0.6875rem", fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.tag}</div>}
            </div>
            <div style={{ padding: "24px 24px 28px" }}>
              <div style={{ fontSize: "0.6875rem", color: "var(--ink)", fontWeight: 400, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>{s.sub}</div>
              <h3 style={{ fontSize: "0.9375rem", fontWeight: 400, color: "var(--ink)", marginBottom: 11 }}>{s.title}</h3>
              <p style={{ fontSize: "0.8125rem", color: "var(--ink-2)", lineHeight: 1.72 }}>{s.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function About() {
  const sp = ["Solar Inverter Repair & AMC", "Plant O&M", "Solar & Substation Design", "EPC & PMC", "IoT & SCADA Monitoring", "Pan India Coverage"];
  return (
    <section style={{ background: "var(--cream)", padding: "64px var(--gutter)" }}>
      <div className="ag" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "72px", alignItems: "center" }}>
        <div className="rv mg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "250px 200px", gap: 14, position: "relative" }}>
          <div className="mi" style={{ gridRow: "1/3" }}><img src="/sunce2.jpg" alt="Sunce Renewables team in Noida" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} /></div>
          <div className="mi"><img src="/sunce4.jpg" alt="Sunce Renewables solar project work" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} /></div>
          <div className="mi"><img src="/sunce1.jpeg" alt="Rooftop solar plant maintained by Sunce Renewables" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} /></div>
          <div style={{ position: "absolute", bottom: -22, right: -22, zIndex: 3, background: "var(--brown)", color: "var(--cream)", borderRadius: 16, padding: "18px 22px", textAlign: "center", boxShadow: "0 12px 36px rgba(20,27,52,0.22)" }}>
            <div style={{ fontSize: "1.875rem", fontWeight: 400, lineHeight: 1 }}>7+</div>
            <div style={{ fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 400, color: "rgba(255,255,255,0.8)", marginTop: 3 }}>Years of<br />Excellence</div>
          </div>
        </div>
        <div className="rv" style={{ transitionDelay: "0.15s" }}>
          <span className="slabel">Who We Are</span>
          <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", fontWeight: 400, color: "var(--ink)", lineHeight: 1.2, marginBottom: 20 }}>Powering India&apos;s Clean Energy Future</h2>
          <p style={{ fontSize: "0.875rem", color: "var(--ink-2)", lineHeight: 1.82, marginBottom: 16 }}>Founded in 2017, Sunce Renewables Pvt. Ltd. is headquartered in Sector 63, NOIDA. We provide innovative products and service solutions — delivering expert consultancy from project conception all the way to commissioning.</p>
          <p style={{ fontSize: "0.875rem", color: "var(--ink-2)", lineHeight: 1.82, marginBottom: 34 }}>Our engineers design solar plants, substations and transmission lines, manage projects through EPC and PMC, keep running plants healthy with PCB-level inverter repair and O&amp;M, and give owners full visibility through IoT &amp; SCADA monitoring.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px", marginBottom: 36 }}>
            {sp.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand)", flexShrink: 0 }} />
                <span style={{ fontSize: "0.8125rem", color: "var(--ink)", fontWeight: 400 }}>{item}</span>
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
    <section style={{ background: "var(--cream-mid)", padding: "64px var(--gutter)" }}>
      <div className="rv" style={{ textAlign: "center", marginBottom: 36 }}>
        <span className="slabel">Why Sunce</span>
        <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", fontWeight: 400, color: "var(--ink)", lineHeight: 1.2 }}>The Sunce Advantage</h2>
      </div>
      <div className="wg" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
        {WHY.map((w, i) => (
          <div key={i} className="rv wc" style={{ transitionDelay: `${i * 0.07}s` }}>
            <div style={{ marginBottom: 14, color: "var(--brand)" }}>
              <w.Icon size={28} />
            </div>
            <h3 style={{ fontSize: "0.9375rem", fontWeight: 400, color: "var(--ink)", marginBottom: 9 }}>{w.title}</h3>
            <p style={{ fontSize: "0.8125rem", color: "var(--ink-2)", lineHeight: 1.72 }}>{w.desc}</p>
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
    { src: "/sunce2.jpg", label: "Solar Farm O&M" },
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
        <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", fontWeight: 400, color: "var(--ink)", lineHeight: 1.2 }}>Projects &amp; Installations</h2>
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
    <section style={{ padding: "48px var(--gutter)", background: "var(--brand-soft)" }}>
      <div className="rv" style={{ margin: "0 auto", textAlign: "center", background: "var(--brown)", padding: "60px 40px", borderRadius: 24, boxShadow: "0 20px 50px rgba(20,27,52,0.2)" }}>
        <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", color: "#fff", marginBottom: 20 }}>Ready to get started?</h2>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.9375rem", maxWidth: 600, margin: "0 auto 32px" }}>Contact our expert team today for a free consultation and quote for inverter service, design, EPC &amp; PMC, or SCADA monitoring.</p>
        <button onClick={openWAModal} className="btn-light" style={{ padding: "16px 36px", fontSize: "0.875rem" }}>Contact Us Now</button>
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
