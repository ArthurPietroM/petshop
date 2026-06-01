import Link from "next/link";
import { horarios } from "@/data";

export default function Footer() {
  return (
    <footer style={{
      background: "var(--navy)",
      color: "var(--cream)",
      padding: "60px 24px 32px",
      marginTop: "0",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "40px",
          marginBottom: "48px",
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <span style={{ fontSize: "28px" }}>🐾</span>
              <span style={{ fontFamily: "Georgia, serif", fontSize: "20px", fontWeight: "bold", color: "var(--amber)" }}>
                Pata<span style={{ color: "var(--cream)" }}>Feliz</span>
              </span>
            </div>
            <p style={{ fontSize: "14px", lineHeight: "1.6", color: "rgba(254,250,244,0.7)", marginBottom: "20px" }}>
              Cuidando do seu pet com amor e dedicação desde 2010. O lar que eles merecem quando estão longe de você.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {["📘", "📸", "🐦", "📱"].map((icon, i) => (
                <a key={i} href="#" style={{
                  width: "36px", height: "36px",
                  background: "rgba(244,162,97,0.15)",
                  borderRadius: "8px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "16px", textDecoration: "none",
                  transition: "background 0.2s",
                }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 style={{ fontFamily: "Georgia, serif", fontSize: "16px", fontWeight: "bold", color: "var(--amber)", marginBottom: "16px" }}>
              Navegação
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { href: "/", label: "Início" },
                { href: "/produtos", label: "Produtos" },
                { href: "/servicos", label: "Serviços" },
                { href: "/agendamento", label: "Agendamento" },
                { href: "/sobre", label: "Sobre Nós" },
                { href: "/contato", label: "Contato" },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} style={{
                    color: "rgba(254,250,244,0.75)",
                    textDecoration: "none",
                    fontSize: "14px",
                    transition: "color 0.2s",
                  }}>
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 style={{ fontFamily: "Georgia, serif", fontSize: "16px", fontWeight: "bold", color: "var(--amber)", marginBottom: "16px" }}>
              Horários
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {horarios.map((h) => (
                <li key={h.dia} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "12px", color: "rgba(254,250,244,0.5)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    {h.dia}
                  </span>
                  <span style={{ fontSize: "14px", color: "var(--cream)", fontWeight: "600" }}>
                    {h.horario}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontFamily: "Georgia, serif", fontSize: "16px", fontWeight: "bold", color: "var(--amber)", marginBottom: "16px" }}>
              Contato
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { icon: "📍", text: "Av. Beira Mar, 1234\nFortaleza - CE, 60165-121" },
                { icon: "📞", text: "(85) 3456-7890" },
                { icon: "📱", text: "(85) 99876-5432 (WhatsApp)" },
                { icon: "✉️", text: "contato@patafeliz.com.br" },
              ].map((item, i) => (
                <li key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "16px", marginTop: "1px", flexShrink: 0 }}>{item.icon}</span>
                  <span style={{ fontSize: "13px", color: "rgba(254,250,244,0.75)", lineHeight: "1.5", whiteSpace: "pre-line" }}>
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(244,162,97,0.2)",
          paddingTop: "24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <p style={{ fontSize: "13px", color: "rgba(254,250,244,0.5)", margin: 0 }}>
            © 2025 PataFeliz Pet Shop. Todos os direitos reservados.
          </p>
          <p style={{ fontSize: "13px", color: "rgba(254,250,244,0.5)", margin: 0 }}>
            Feito com 🐾 em Fortaleza-CE
          </p>
        </div>
      </div>
    </footer>
  );
}
