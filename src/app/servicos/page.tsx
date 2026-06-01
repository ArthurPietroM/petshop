import Link from "next/link";
import { servicos } from "@/data";

export default function ServicosPage() {
  return (
    <div>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
        padding: "60px 24px",
        textAlign: "center",
      }}>
        <h1 style={{
          fontFamily: "Georgia, serif",
          fontSize: "42px",
          fontWeight: "bold",
          color: "var(--cream)",
          marginBottom: "12px",
        }}>
          🩺 Nossos Serviços
        </h1>
        <p style={{ color: "rgba(254,250,244,0.75)", fontSize: "17px", maxWidth: "520px", margin: "0 auto" }}>
          Cuidado completo para o seu pet com profissionais especializados e estrutura moderna.
        </p>
      </div>

      {/* Services */}
      <section style={{ padding: "80px 24px", background: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            {servicos.map((s, i) => (
              <div key={s.id} style={{
                display: "grid",
                gridTemplateColumns: i % 2 === 0 ? "1fr 2fr" : "2fr 1fr",
                gap: "40px",
                background: "white",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
              }} className="service-row">
                {/* Visual panel */}
                {i % 2 === 0 && (
                  <div style={{
                    background: `linear-gradient(135deg, ${s.cor}22, ${s.cor}44)`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "48px 32px",
                    gap: "16px",
                    borderRight: `4px solid ${s.cor}`,
                  }}>
                    <div style={{
                      fontSize: "72px",
                      filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.1))",
                    }}>
                      {s.emoji}
                    </div>
                    {s.popular && (
                      <span style={{
                        background: "var(--amber)",
                        color: "var(--navy)",
                        fontSize: "12px", fontWeight: "700",
                        padding: "6px 16px", borderRadius: "999px",
                        textTransform: "uppercase", letterSpacing: "1px",
                      }}>
                        ⭐ Mais Popular
                      </span>
                    )}
                  </div>
                )}

                {/* Content */}
                <div style={{ padding: "40px" }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px",
                  }}>
                    <span style={{
                      display: "inline-block",
                      width: "4px", height: "24px",
                      background: s.cor,
                      borderRadius: "2px",
                    }} />
                    <h2 style={{
                      fontFamily: "Georgia, serif",
                      fontSize: "26px", fontWeight: "bold",
                      color: "var(--navy)",
                    }}>
                      {s.nome}
                    </h2>
                  </div>

                  <p style={{
                    fontSize: "15px", color: "var(--text-muted)",
                    lineHeight: "1.7", marginBottom: "24px",
                  }}>
                    {s.descricao}
                  </p>

                  {/* Benefits */}
                  <div style={{ marginBottom: "24px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "700", color: "var(--navy)", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                      Inclui:
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {s.beneficios.map((b) => (
                        <span key={b} style={{
                          background: `${s.cor}15`,
                          color: s.cor,
                          fontSize: "13px",
                          fontWeight: "600",
                          padding: "6px 14px",
                          borderRadius: "999px",
                          border: `1px solid ${s.cor}30`,
                        }}>
                          ✓ {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Animals */}
                  <div style={{ marginBottom: "28px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "700", color: "var(--navy)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>
                      Para:
                    </p>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {s.animais.map((a) => (
                        <span key={a} style={{
                          fontSize: "13px", color: "var(--text-muted)",
                          background: "var(--cream-dark)",
                          padding: "4px 12px", borderRadius: "999px",
                        }}>
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{
                    display: "flex", alignItems: "center", gap: "20px",
                    flexWrap: "wrap",
                  }}>
                    <div>
                      <div style={{ fontSize: "22px", fontWeight: "700", color: s.cor, fontFamily: "Georgia, serif" }}>
                        {s.preco}
                      </div>
                      <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                        ⏱ Duração: {s.duracao}
                      </div>
                    </div>
                    <Link href="/agendamento" style={{
                      padding: "12px 28px",
                      background: s.cor,
                      color: "white",
                      borderRadius: "12px",
                      textDecoration: "none",
                      fontWeight: "700",
                      fontSize: "14px",
                      fontFamily: "Georgia, serif",
                    }}>
                      Agendar →
                    </Link>
                  </div>
                </div>

                {/* Visual panel right side */}
                {i % 2 !== 0 && (
                  <div style={{
                    background: `linear-gradient(135deg, ${s.cor}22, ${s.cor}44)`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "48px 32px",
                    gap: "16px",
                    borderLeft: `4px solid ${s.cor}`,
                  }}>
                    <div style={{
                      fontSize: "72px",
                      filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.1))",
                    }}>
                      {s.emoji}
                    </div>
                    {s.popular && (
                      <span style={{
                        background: "var(--amber)",
                        color: "var(--navy)",
                        fontSize: "12px", fontWeight: "700",
                        padding: "6px 16px", borderRadius: "999px",
                        textTransform: "uppercase", letterSpacing: "1px",
                      }}>
                        ⭐ Mais Popular
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "80px 24px",
        background: "var(--cream-dark)",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "32px", fontWeight: "bold", color: "var(--navy)", marginBottom: "16px" }}>
            Pronto para agendar?
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "16px", marginBottom: "32px" }}>
            Escolha o serviço ideal e agende online em menos de 2 minutos.
          </p>
          <Link href="/agendamento" style={{
            padding: "16px 40px",
            background: "var(--amber)",
            color: "var(--navy)",
            borderRadius: "14px",
            textDecoration: "none",
            fontWeight: "700",
            fontSize: "17px",
            fontFamily: "Georgia, serif",
            boxShadow: "0 8px 24px rgba(244,162,97,0.35)",
          }}>
            Agendar Agora →
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .service-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
