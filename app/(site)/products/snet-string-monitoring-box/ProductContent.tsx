"use client";

import { useEffect, useState } from "react";


function useReveal() {
  useEffect(() => {
    const observed = new WeakSet<Element>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).dataset.rv = "in";
          obs.unobserve(e.target);
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll<HTMLElement>(".rv").forEach((el) => {
      if (!observed.has(el)) { observed.add(el); obs.observe(el); }
    });
    return () => obs.disconnect();
  }, []);
}


export default function ProductPage() {
  useReveal();

  return (
    <main>

      {/* Hero */}
      <section style={{
        minHeight: "40vh", background: "var(--brand-deep)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "104px var(--gutter) 40px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{ zIndex: 2 }}>
          <h1 style={{ fontSize: "clamp(1.5rem, 2.2vw, 1.75rem)", fontWeight: 400, color: "#fff", lineHeight: 1.15, margin: "0 0 10px" }}>
            SNet String Monitoring Box
          </h1>
          <div style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>
            <a href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</a> / SNet String Monitoring Box
          </div>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: "56px var(--gutter)", background: "#fff" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: 60, alignItems: "center" }}>
          
          <div className="rv prod-img-wrap">
            <div className="prod-img-arc" />
            <img src="/SNet String Monitoring Box.webp" alt="SNet String Monitoring Box" style={{ width: "100%", height: "auto", display: "block", position: "relative", zIndex: 1 }} />
          </div>

          <div className="rv">
            <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", fontWeight: 400, color: "var(--ink)", marginBottom: 12 }}>SNet String Monitoring Box</h2>
            <p style={{ fontSize: "0.875rem", color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 24 }}>
              We are the only Indian manufacturer to offer a String Monitoring Box with our own proprietary monitoring card featuring LoRa technology for data communication.
            </p>
            
            <div style={{ marginBottom: 32 }}>
              <h3 style={{ fontSize: "0.9375rem", fontWeight: 400, color: "var(--ink)", marginBottom: 16 }}>Key Benefits:</h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { t: "Maximize Energy Production", d: "Ensure each solar string is performing at its peak." },
                  { t: "Reduce Downtime", d: "Instantly detect issues and take corrective action." },
                  { t: "Cost-Efficiency", d: "Improve system ROI with increased energy production and reduced maintenance costs." },
                  { t: "Remote Access", d: "Monitor your solar installation from anywhere." },
                  { t: "Proven Reliability", d: "Rely on a product designed by experts with deep industry knowledge." }
                ].map((f, i) => (
                  <li key={i} style={{ display: "flex", gap: 12, fontSize: "0.875rem", color: "var(--ink-2)" }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand)", marginTop: 7, flexShrink: 0 }} />
                    <div>
                      <strong style={{ color: "var(--ink)" }}>{f.t}:</strong> {f.d}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: "0.9375rem", fontWeight: 400, color: "var(--ink)", marginBottom: 16 }}>Specifications:</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { l: "Technology", v: "LoRa (Wireless)" },
                  { l: "Input Voltage", v: "1000-1500VDC" },
                  { l: "No. of Strings", v: "8/12/16/24" },
                  { l: "Protection", v: "IP65" },
                  { l: "Certifications", v: "CE, ROHS, ISO" }
                ].map((s, i) => (
                  <div key={i} style={{ padding: "10px 14px", background: "#f8f9fa", borderRadius: 8 }}>
                    <div style={{ fontSize: "0.6875rem", color: "var(--ink-3)", textTransform: "uppercase", fontWeight: 400 }}>{s.l}</div>
                    <div style={{ fontSize: "0.8125rem", color: "var(--ink)", fontWeight: 400 }}>{s.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
