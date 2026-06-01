"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/produtos", label: "Produtos" },
  { href: "/servicos", label: "Serviços" },
  { href: "/agendamento", label: "Agendar" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header style={{
      background: "var(--navy)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      boxShadow: "0 2px 20px rgba(0,0,0,0.25)",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 24px",
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "32px" }}>🐾</span>
          <span style={{
            fontFamily: "Georgia, serif",
            fontSize: "22px",
            fontWeight: "bold",
            color: "var(--amber)",
            letterSpacing: "-0.5px",
          }}>
            Pata<span style={{ color: "var(--cream)" }}>Feliz</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: "8px" }} className="desktop-nav">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const isAgend = link.href === "/agendamento";
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: isAgend ? "8px 20px" : "8px 14px",
                  borderRadius: "8px",
                  fontFamily: "Georgia, serif",
                  fontSize: "14px",
                  fontWeight: isActive ? "700" : "500",
                  color: isAgend ? "var(--navy)" : isActive ? "var(--amber)" : "rgba(254,250,244,0.85)",
                  background: isAgend ? "var(--amber)" : isActive ? "rgba(244,162,97,0.12)" : "transparent",
                  textDecoration: "none",
                  transition: "all 0.2s",
                  border: isAgend ? "none" : "1px solid transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "var(--cream)",
            fontSize: "24px",
            cursor: "pointer",
          }}
          className="mobile-burger"
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav style={{
          background: "var(--navy-light)",
          padding: "16px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          borderTop: "1px solid rgba(244,162,97,0.2)",
        }}>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  fontFamily: "Georgia, serif",
                  fontSize: "15px",
                  color: isActive ? "var(--amber)" : "var(--cream)",
                  background: isActive ? "rgba(244,162,97,0.15)" : "transparent",
                  textDecoration: "none",
                  fontWeight: isActive ? "700" : "400",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-burger { display: block !important; }
        }
      `}</style>
    </header>
  );
}
