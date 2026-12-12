"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { PROJECTS_WHATSAPP_NUMBER, isProjectServicePath } from "../lib/site";
import { FaWhatsapp } from "react-icons/fa";
import { LuX } from "react-icons/lu";

export const WHATSAPP_NUMBER = "916392189472";

/** WhatsApp number for the current page: the Design & PMC and EPC pages use their own number. */
export function useWhatsappNumber() {
  const pathname = usePathname();
  return isProjectServicePath(pathname) ? PROJECTS_WHATSAPP_NUMBER : WHATSAPP_NUMBER;
}

const WA_SVG = (size = 24, color = "white") => <FaWhatsapp size={size} color={color} aria-hidden />;

type WAFormState = { name: string; phone: string; message: string };

export function WAModal({ onClose }: { onClose: () => void }) {
  const waNumber = useWhatsappNumber();
  const [form, setForm] = useState<WAFormState>({
    name: "",
    phone: "",
    message: "",
  });

  const valid = form.name.trim() && form.phone.trim() && form.message.trim();

  const handleSend = () => {
    const text = `Hello Sunce Renewables! 👋\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Message:* ${form.message}`;
    window.open(
      `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
    onClose();
  };

  return (
    <div
      className="mo"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        background: "rgba(20,27,52,0.35)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="mb"
        style={{
          width: "100%",
          maxWidth: 440,
          background: "#fff",
          borderRadius: 24,
          padding: 32,
          position: "relative",
          boxShadow: "0 24px 60px rgba(20,27,52,0.18)",
        }}
      >
        <button
          className="mc"
          onClick={onClose}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            width: 32,
            height: 32,
            borderRadius: "50%",
            border: "none",
            background: "#f5f5f5",
            cursor: "pointer",
            fontSize: "0.75rem",
          }}
        >
          <LuX size={18} aria-hidden />
        </button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 14,
              background: "#25D366",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {WA_SVG(26)}
          </div>
          <div>
            <h3
              style={{
                fontSize: "0.9375rem",
                fontWeight: 400,
                color: "var(--ink)",
                lineHeight: 1.35,
              }}
            >
              Chat on WhatsApp
            </h3>
            <p
              style={{
                fontSize: "0.6875rem",
                color: "var(--ink-2)",
                marginTop: 2,
              }}
            >
              Fill your details — WhatsApp opens instantly
            </p>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { label: "Your Name", key: "name", placeholder: "Enter your full name", type: "text" },
            { label: "Phone Number", key: "phone", placeholder: "+91 XXXXX XXXXX", type: "tel" },
          ].map((f) => (
            <div key={f.key}>
              <label
                style={{
                  fontSize: "0.6875rem",
                  color: "var(--ink)",
                  fontWeight: 400,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: 6,
                }}
              >
                {f.label} *
              </label>
              <input
                style={{
                  width: "100%",
                  padding: "13px 16px",
                  borderRadius: 10,
                  border: "1.5px solid var(--border-mid)",
                  fontSize: "0.8125rem",
                  outline: "none",
                }}
                type={f.type}
                placeholder={f.placeholder}
                value={form[f.key as keyof WAFormState]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              />
            </div>
          ))}
          <div>
            <label
              style={{
                fontSize: "0.6875rem",
                color: "var(--ink)",
                fontWeight: 400,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: 6,
              }}
            >
              Your Message *
            </label>
            <textarea
              style={{
                width: "100%",
                padding: "13px 16px",
                borderRadius: 10,
                border: "1.5px solid var(--border-mid)",
                fontSize: "0.8125rem",
                outline: "none",
                height: 100,
                resize: "none",
              }}
              placeholder="Tell us about your solar project..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={!valid}
            style={{
              marginTop: 4,
              width: "100%",
              padding: "14px",
              borderRadius: 12,
              background: "#25D366",
              color: "#fff",
              border: "none",
              fontWeight: 400,
              fontSize: "0.875rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              cursor: valid ? "pointer" : "not-allowed",
              opacity: valid ? 1 : 0.6,
            }}
          >
            {WA_SVG(20)}
            Send on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

export function FloatingWA({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        width: 60,
        height: 60,
        borderRadius: "50%",
        background: "#25D366",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 8px 24px rgba(37,211,102,0.35)",
        border: "none",
        cursor: "pointer",
        zIndex: 998,
        transition: "transform 0.3s cubic-bezier(.34,1.56,.64,1)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1) rotate(5deg)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {WA_SVG(32)}
    </button>
  );
}
