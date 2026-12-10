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
            SNet IoT Gateway
          </h1>
          <div style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>
            <a href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</a> / SNet IoT Gateway
          </div>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: "56px var(--gutter)", background: "#fff" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: 60, alignItems: "center" }}>
          
          <div className="rv prod-img-wrap">
            <div className="prod-img-arc" />
            <img src="/3.png" alt="SNet IoT Gateway" style={{ width: "100%", height: "auto", display: "block", position: "relative", zIndex: 1 }} />
          </div>

          <div className="rv">
            <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", fontWeight: 400, color: "var(--ink)", marginBottom: 12 }}>SNet IoT Gateway</h2>
            <div style={{ fontSize: "0.875rem", fontWeight: 400, color: "var(--ink-2)", marginBottom: 20 }}>Unlock the Power of Real-Time Information</div>
            
            <div style={{ marginBottom: 32 }}>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "Digital Inputs for remote monitoring",
                  "Digital Outputs for remote controls",
                  "RS232 and RS485 Ports for data acquisition",
                  "Supports HTTP, TCP/IP, FTP, and MQTT",
                  "Programmable Automation Logic",
                  "Built-In Real-Time Clock (RTC)",
                  "Ultra-Low Consumption Energy-efficient design",
                  "Wide Operating Temperature: -40~+85°C"
                ].map((f, i) => (
                  <li key={i} style={{ display: "flex", gap: 12, fontSize: "0.875rem", color: "var(--ink-2)", alignItems: "flex-start" }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand)", marginTop: 7, flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: "0.9375rem", fontWeight: 400, color: "var(--ink)", marginBottom: 16 }}>Specifications:</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { l: "GSM", v: "850/900/1800/1900MHz" },
                  { l: "Inputs", v: "2 Digital Inputs" },
                  { l: "Outputs", v: "2 Digital Outputs" },
                  { l: "UART", v: "RS232/RS485/TTL" },
                  { l: "Power", v: "9-24V DC" },
                  { l: "Sensitivity", v: "-109dBm" }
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
