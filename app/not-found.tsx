import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/career", label: "Career" },
];

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px var(--gutter)",
        background: "var(--brand-deep)",
        color: "#fff",
      }}
    >
      <p
        style={{
          fontSize: "0.75rem",
          fontWeight: 400,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.8)",
          marginBottom: 12,
        }}
      >
        404 — Page Not Found
      </p>
      <h1
        style={{
          fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)",
          fontWeight: 400,
          margin: "0 0 12px",
        }}
      >
        This page could not be found
      </h1>
      <p style={{ color: "rgba(255,255,255,0.65)", maxWidth: 520, lineHeight: 1.7, margin: "0 0 28px" }}>
        The page you are looking for may have moved or does not exist. Explore
        our solar inverter services and SNet solar monitoring products instead.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            style={{
              padding: "10px 18px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 400,
              fontSize: "0.8125rem",
            }}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </main>
  );
}
