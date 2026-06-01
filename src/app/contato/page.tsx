"use client";
import { useState } from "react";
import { horarios } from "@/data";

export default function ContatoPage() {
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", assunto: "", mensagem: "" });
  const [enviado, setEnviado] = useState(false);

  const update = (field: string, val: string) =>
    setForm((prev) => ({ ...prev, [field]: val }));

  const handleSubmit = () => {
    if (form.nome && form.email && form.mensagem) setEnviado(true);
  };

  return (
    <div>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
        padding: "60px 24px",
        textAlign: "center",
      }}>
        <h1 style={{
          fontFamily: "Georgia, serif", fontSize: "42px",
          fontWeight: "bold", color: "var(--cream)", marginBottom: "12px",
        }}>
          📞 Contato
        </h1>
        <p style={{ color: "rgba(254,250,244,0.75)", fontSize: "17px" }}>
          Estamos aqui para ajudar você e seu pet
        </p>
      </div>

      <section style={{ padding: "80px 24px", background: "var(--cream)" }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: "60px",
          alignItems: "flex-start",
        }} className="contact-grid">

          {/* Info column */}
          <div>
            <h2 style={{
              fontFamily: "Georgia, serif", fontSize: "28px",
              fontWeight: "bold", color: "var(--navy)", marginBottom: "32px",
            }}>
              Informações de contato
            </h2>

            {/* Contact cards */}
            {[
              {
                emoji: "📍",
                titulo: "Endereço",
                conteudo: "Av. Beira Mar, 1234\nMeireles, Fortaleza - CE\nCEP: 60165-121",
              },
              {
                emoji: "📞",
                titulo: "Telefone",
                conteudo: "(85) 3456-7890\n(85) 99876-5432 (WhatsApp)",
              },
              {
                emoji: "✉️",
                titulo: "E-mail",
                conteudo: "contato@patafeliz.com.br\natendimento@patafeliz.com.br",
              },
            ].map((item) => (
              <div key={item.titulo} style={{
                display: "flex", gap: "16px",
                padding: "20px",
                background: "white",
                borderRadius: "16px",
                marginBottom: "16px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                alignItems: "flex-start",
              }}>
                <div style={{
                  width: "48px", height: "48px",
                  background: "linear-gradient(135deg, var(--amber) 0%, var(--amber-dark) 100%)",
                  borderRadius: "12px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "22px",
                  flexShrink: 0,
                }}>
                  {item.emoji}
                </div>
                <div>
                  <div style={{ fontWeight: "700", color: "var(--navy)", marginBottom: "4px" }}>
                    {item.titulo}
                  </div>
                  <div style={{
                    fontSize: "14px", color: "var(--text-muted)",
                    lineHeight: "1.6", whiteSpace: "pre-line",
                  }}>
                    {item.conteudo}
                  </div>
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5585998765432"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex", alignItems: "center", gap: "12px",
                padding: "16px 24px",
                background: "#25D366",
                color: "white",
                borderRadius: "14px",
                textDecoration: "none",
                fontWeight: "700",
                fontSize: "15px",
                marginBottom: "32px",
                boxShadow: "0 4px 16px rgba(37,211,102,0.3)",
              }}
            >
              <span style={{ fontSize: "24px" }}>📱</span>
              Fale conosco pelo WhatsApp
            </a>

            {/* Hours */}
            <div style={{
              background: "var(--navy)",
              borderRadius: "16px",
              padding: "24px",
            }}>
              <h3 style={{
                fontFamily: "Georgia, serif", fontSize: "18px",
                fontWeight: "bold", color: "var(--amber)", marginBottom: "16px",
              }}>
                🕐 Horários de Atendimento
              </h3>
              {horarios.map((h) => (
                <div key={h.dia} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "8px 0",
                  borderBottom: "1px solid rgba(254,250,244,0.08)",
                  fontSize: "14px",
                }}>
                  <span style={{ color: "rgba(254,250,244,0.7)" }}>{h.dia}</span>
                  <span style={{ fontWeight: "600", color: "var(--cream)" }}>{h.horario}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form column */}
          <div>
            {enviado ? (
              <div style={{
                textAlign: "center",
                padding: "60px 40px",
                background: "white",
                borderRadius: "24px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              }}>
                <div style={{ fontSize: "64px", marginBottom: "20px" }}>✅</div>
                <h3 style={{
                  fontFamily: "Georgia, serif", fontSize: "26px",
                  fontWeight: "bold", color: "var(--navy)", marginBottom: "12px",
                }}>
                  Mensagem enviada!
                </h3>
                <p style={{ color: "var(--text-muted)", lineHeight: "1.6", marginBottom: "24px" }}>
                  Obrigado pelo contato, <strong>{form.nome}</strong>! 
                  Responderemos em até 24 horas no e-mail <strong>{form.email}</strong>.
                </p>
                <button
                  onClick={() => { setEnviado(false); setForm({ nome: "", email: "", telefone: "", assunto: "", mensagem: "" }); }}
                  style={{
                    padding: "12px 28px",
                    background: "var(--amber)", color: "var(--navy)",
                    border: "none", borderRadius: "10px",
                    fontWeight: "700", fontSize: "15px",
                    cursor: "pointer", fontFamily: "Georgia, serif",
                  }}
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <div style={{
                background: "white",
                borderRadius: "24px",
                padding: "40px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              }}>
                <h2 style={{
                  fontFamily: "Georgia, serif", fontSize: "24px",
                  fontWeight: "bold", color: "var(--navy)", marginBottom: "8px",
                }}>
                  Envie uma mensagem
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "28px" }}>
                  Responderemos em até 24 horas úteis.
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: "var(--navy)", marginBottom: "8px" }}>
                      Nome *
                    </label>
                    <input
                      type="text"
                      value={form.nome}
                      onChange={(e) => update("nome", e.target.value)}
                      placeholder="Seu nome"
                      style={{
                        width: "100%", padding: "12px 14px",
                        borderRadius: "10px",
                        border: "2px solid rgba(38,70,83,0.15)",
                        fontSize: "14px", fontFamily: "Georgia, serif",
                        outline: "none",
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: "var(--navy)", marginBottom: "8px" }}>
                      Telefone
                    </label>
                    <input
                      type="tel"
                      value={form.telefone}
                      onChange={(e) => update("telefone", e.target.value)}
                      placeholder="(85) 99999-9999"
                      style={{
                        width: "100%", padding: "12px 14px",
                        borderRadius: "10px",
                        border: "2px solid rgba(38,70,83,0.15)",
                        fontSize: "14px", fontFamily: "Georgia, serif",
                        outline: "none",
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: "var(--navy)", marginBottom: "8px" }}>
                    E-mail *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="seu@email.com"
                    style={{
                      width: "100%", padding: "12px 14px",
                      borderRadius: "10px",
                      border: "2px solid rgba(38,70,83,0.15)",
                      fontSize: "14px", fontFamily: "Georgia, serif",
                      outline: "none",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: "var(--navy)", marginBottom: "8px" }}>
                    Assunto
                  </label>
                  <select
                    value={form.assunto}
                    onChange={(e) => update("assunto", e.target.value)}
                    style={{
                      width: "100%", padding: "12px 14px",
                      borderRadius: "10px",
                      border: "2px solid rgba(38,70,83,0.15)",
                      fontSize: "14px", fontFamily: "Georgia, serif",
                      background: "white", outline: "none",
                    }}
                  >
                    <option value="">Selecione um assunto</option>
                    <option>Dúvida sobre serviços</option>
                    <option>Informações sobre produtos</option>
                    <option>Agendamento</option>
                    <option>Reclamação</option>
                    <option>Elogio</option>
                    <option>Outro</option>
                  </select>
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: "var(--navy)", marginBottom: "8px" }}>
                    Mensagem *
                  </label>
                  <textarea
                    value={form.mensagem}
                    onChange={(e) => update("mensagem", e.target.value)}
                    placeholder="Escreva sua mensagem aqui..."
                    rows={5}
                    style={{
                      width: "100%", padding: "12px 14px",
                      borderRadius: "10px",
                      border: "2px solid rgba(38,70,83,0.15)",
                      fontSize: "14px", fontFamily: "Georgia, serif",
                      outline: "none", resize: "vertical",
                    }}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!form.nome || !form.email || !form.mensagem}
                  style={{
                    width: "100%", padding: "16px",
                    background: form.nome && form.email && form.mensagem ? "var(--teal)" : "rgba(38,70,83,0.1)",
                    color: form.nome && form.email && form.mensagem ? "white" : "var(--text-muted)",
                    borderRadius: "12px",
                    border: "none",
                    fontWeight: "700",
                    fontSize: "16px",
                    cursor: form.nome && form.email && form.mensagem ? "pointer" : "not-allowed",
                    fontFamily: "Georgia, serif",
                    transition: "all 0.2s",
                  }}
                >
                  Enviar Mensagem →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section style={{ padding: "0" }}>
        <div style={{
          height: "320px",
          background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "16px",
        }}>
          <div style={{ fontSize: "48px" }}>📍</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: "20px", color: "var(--cream)", fontWeight: "bold" }}>
            Av. Beira Mar, 1234 — Meireles, Fortaleza-CE
          </div>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "12px 28px",
              background: "var(--amber)",
              color: "var(--navy)",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "700",
              fontSize: "14px",
            }}
          >
            Ver no Google Maps →
          </a>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
