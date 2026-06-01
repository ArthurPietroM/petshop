import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "80vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 24px",
      background: "var(--cream)",
      textAlign: "center",
    }}>
      <div>
        <div style={{ fontSize: "80px", marginBottom: "24px" }}>🐾</div>
        <h1 style={{
          fontFamily: "Georgia, serif",
          fontSize: "48px",
          fontWeight: "bold",
          color: "var(--navy)",
          marginBottom: "16px",
        }}>
          404
        </h1>
        <h2 style={{
          fontFamily: "Georgia, serif",
          fontSize: "24px",
          color: "var(--text-muted)",
          marginBottom: "12px",
        }}>
          Página não encontrada
        </h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "32px", fontSize: "16px" }}>
          Parece que essa página fugiu como um gato travesso! 🐈
        </p>
        <Link href="/" style={{
          padding: "14px 32px",
          background: "var(--amber)",
          color: "var(--navy)",
          borderRadius: "12px",
          textDecoration: "none",
          fontWeight: "700",
          fontSize: "16px",
          fontFamily: "Georgia, serif",
        }}>
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}
