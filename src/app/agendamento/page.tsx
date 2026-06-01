"use client";
import { useState } from "react";
import { servicos } from "@/data";

const horariosList = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
];

type FormData = {
  nome: string;
  telefone: string;
  email: string;
  servico: string;
  animal: string;
  raca: string;
  peso: string;
  data: string;
  horario: string;
  obs: string;
};

export default function AgendamentoPage() {
  const [step, setStep] = useState(1);
  const [enviado, setEnviado] = useState(false);
  const [form, setForm] = useState<FormData>({
    nome: "", telefone: "", email: "",
    servico: "", animal: "", raca: "", peso: "",
    data: "", horario: "", obs: "",
  });

  const update = (field: keyof FormData, val: string) =>
    setForm((prev) => ({ ...prev, [field]: val }));

  const canNext1 = form.servico && form.animal;
  const canNext2 = form.data && form.horario;
  const canSubmit = form.nome && form.telefone && form.email;

  const handleSubmit = () => {
    if (canSubmit) setEnviado(true);
  };

  const selectedServico = servicos.find((s) => s.id.toString() === form.servico);

  if (enviado) {
    return (
      <div style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        background: "var(--cream)",
      }}>
        <div style={{
          textAlign: "center",
          background: "white",
          padding: "60px 40px",
          borderRadius: "24px",
          boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
          maxWidth: "500px",
          width: "100%",
        }}>
          <div style={{ fontSize: "72px", marginBottom: "24px" }}>🎉</div>
          <h2 style={{
            fontFamily: "Georgia, serif", fontSize: "32px",
            fontWeight: "bold", color: "var(--navy)", marginBottom: "12px",
          }}>
            Agendamento Confirmado!
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "16px", lineHeight: "1.6", marginBottom: "24px" }}>
            Olá <strong>{form.nome}</strong>! Seu agendamento foi recebido com sucesso. 
            Enviaremos a confirmação para <strong>{form.email}</strong> e entraremos em contato pelo número informado.
          </p>
          <div style={{
            background: "var(--cream-dark)",
            borderRadius: "16px",
            padding: "20px",
            marginBottom: "28px",
            textAlign: "left",
          }}>
            {[
              { label: "Serviço", value: selectedServico?.nome || form.servico },
              { label: "Animal", value: `${form.animal}${form.raca ? ` (${form.raca})` : ""}` },
              { label: "Data", value: form.data },
              { label: "Horário", value: form.horario },
            ].map((item) => (
              <div key={item.label} style={{
                display: "flex", justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: "1px solid rgba(0,0,0,0.06)",
                fontSize: "14px",
              }}>
                <span style={{ color: "var(--text-muted)" }}>{item.label}</span>
                <span style={{ fontWeight: "600", color: "var(--navy)" }}>{item.value}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => { setEnviado(false); setStep(1); setForm({ nome: "", telefone: "", email: "", servico: "", animal: "", raca: "", peso: "", data: "", horario: "", obs: "" }); }}
            style={{
              padding: "14px 32px",
              background: "var(--amber)",
              color: "var(--navy)",
              borderRadius: "12px",
              border: "none",
              fontWeight: "700",
              fontSize: "16px",
              cursor: "pointer",
              fontFamily: "Georgia, serif",
            }}
          >
            Novo Agendamento
          </button>
        </div>
      </div>
    );
  }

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
          📅 Agendamento
        </h1>
        <p style={{ color: "rgba(254,250,244,0.75)", fontSize: "17px" }}>
          Agende seu serviço em poucos passos
        </p>
      </div>

      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "48px 24px" }}>
        {/* Progress */}
        <div style={{
          display: "flex", alignItems: "center", gap: "0", marginBottom: "48px",
        }}>
          {[1, 2, 3].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", flex: "1" }}>
              <div style={{
                width: "40px", height: "40px",
                borderRadius: "50%",
                background: step >= s ? "var(--amber)" : "rgba(38,70,83,0.1)",
                color: step >= s ? "var(--navy)" : "var(--text-muted)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: "700", fontSize: "16px",
                flexShrink: 0,
                transition: "all 0.3s",
              }}>
                {step > s ? "✓" : s}
              </div>
              <div style={{ flex: 1, textAlign: "center" }}>
                <div style={{
                  fontSize: "12px", fontWeight: "600",
                  color: step >= s ? "var(--navy)" : "var(--text-muted)",
                }}>
                  {["Serviço", "Data", "Dados"][i]}
                </div>
              </div>
              {i < 2 && (
                <div style={{
                  height: "2px", flex: "1",
                  background: step > s + 1 ? "var(--amber)" : "rgba(38,70,83,0.15)",
                  transition: "all 0.3s",
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", color: "var(--navy)", marginBottom: "24px" }}>
              Escolha o serviço e seu pet
            </h2>

            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "var(--navy)", marginBottom: "12px" }}>
                Serviço desejado *
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px" }}>
                {servicos.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => update("servico", s.id.toString())}
                    style={{
                      padding: "16px",
                      borderRadius: "14px",
                      border: "2px solid",
                      borderColor: form.servico === s.id.toString() ? s.cor : "rgba(38,70,83,0.15)",
                      background: form.servico === s.id.toString() ? `${s.cor}15` : "white",
                      textAlign: "left",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{ fontSize: "24px", marginBottom: "6px" }}>{s.emoji}</div>
                    <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--navy)" }}>{s.nome}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>{s.preco}</div>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "var(--navy)", marginBottom: "12px" }}>
                Tipo de animal *
              </label>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {[
                  { val: "cachorro", label: "🐕 Cachorro" },
                  { val: "gato", label: "🐈 Gato" },
                  { val: "pássaro", label: "🦜 Pássaro" },
                  { val: "outro", label: "🐾 Outro" },
                ].map((a) => (
                  <button
                    key={a.val}
                    onClick={() => update("animal", a.val)}
                    style={{
                      padding: "10px 20px",
                      borderRadius: "999px",
                      border: "2px solid",
                      borderColor: form.animal === a.val ? "var(--amber)" : "rgba(38,70,83,0.15)",
                      background: form.animal === a.val ? "var(--amber)" : "white",
                      color: form.animal === a.val ? "var(--navy)" : "var(--text-muted)",
                      fontWeight: "600",
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "var(--navy)", marginBottom: "8px" }}>
                  Raça (opcional)
                </label>
                <input
                  type="text"
                  value={form.raca}
                  onChange={(e) => update("raca", e.target.value)}
                  placeholder="Ex: Labrador"
                  style={{
                    width: "100%", padding: "12px 16px",
                    borderRadius: "12px",
                    border: "2px solid rgba(38,70,83,0.15)",
                    fontSize: "14px", fontFamily: "Georgia, serif",
                    outline: "none",
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "var(--navy)", marginBottom: "8px" }}>
                  Peso aproximado
                </label>
                <input
                  type="text"
                  value={form.peso}
                  onChange={(e) => update("peso", e.target.value)}
                  placeholder="Ex: 10kg"
                  style={{
                    width: "100%", padding: "12px 16px",
                    borderRadius: "12px",
                    border: "2px solid rgba(38,70,83,0.15)",
                    fontSize: "14px", fontFamily: "Georgia, serif",
                    outline: "none",
                  }}
                />
              </div>
            </div>

            <button
              disabled={!canNext1}
              onClick={() => setStep(2)}
              style={{
                width: "100%", padding: "16px",
                background: canNext1 ? "var(--amber)" : "rgba(38,70,83,0.1)",
                color: canNext1 ? "var(--navy)" : "var(--text-muted)",
                borderRadius: "12px",
                border: "none",
                fontWeight: "700",
                fontSize: "16px",
                cursor: canNext1 ? "pointer" : "not-allowed",
                fontFamily: "Georgia, serif",
                transition: "all 0.2s",
              }}
            >
              Próximo →
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", color: "var(--navy)", marginBottom: "24px" }}>
              Escolha data e horário
            </h2>

            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "var(--navy)", marginBottom: "8px" }}>
                Data *
              </label>
              <input
                type="date"
                value={form.data}
                onChange={(e) => update("data", e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                style={{
                  width: "100%", padding: "12px 16px",
                  borderRadius: "12px",
                  border: "2px solid rgba(38,70,83,0.15)",
                  fontSize: "15px", fontFamily: "Georgia, serif",
                  outline: "none",
                  background: "white",
                }}
              />
            </div>

            <div style={{ marginBottom: "32px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "var(--navy)", marginBottom: "12px" }}>
                Horário *
              </label>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))",
                gap: "10px",
              }}>
                {horariosList.map((h) => (
                  <button
                    key={h}
                    onClick={() => update("horario", h)}
                    style={{
                      padding: "12px",
                      borderRadius: "10px",
                      border: "2px solid",
                      borderColor: form.horario === h ? "var(--amber)" : "rgba(38,70,83,0.15)",
                      background: form.horario === h ? "var(--amber)" : "white",
                      color: form.horario === h ? "var(--navy)" : "var(--text-muted)",
                      fontWeight: "600",
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => setStep(1)}
                style={{
                  flex: 1, padding: "16px",
                  background: "transparent",
                  color: "var(--navy)",
                  border: "2px solid rgba(38,70,83,0.2)",
                  borderRadius: "12px",
                  fontWeight: "600",
                  fontSize: "16px",
                  cursor: "pointer",
                  fontFamily: "Georgia, serif",
                }}
              >
                ← Voltar
              </button>
              <button
                disabled={!canNext2}
                onClick={() => setStep(3)}
                style={{
                  flex: 2, padding: "16px",
                  background: canNext2 ? "var(--amber)" : "rgba(38,70,83,0.1)",
                  color: canNext2 ? "var(--navy)" : "var(--text-muted)",
                  borderRadius: "12px",
                  border: "none",
                  fontWeight: "700",
                  fontSize: "16px",
                  cursor: canNext2 ? "pointer" : "not-allowed",
                  fontFamily: "Georgia, serif",
                }}
              >
                Próximo →
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", color: "var(--navy)", marginBottom: "24px" }}>
              Seus dados de contato
            </h2>

            {/* Summary */}
            <div style={{
              background: "var(--cream-dark)",
              borderRadius: "16px",
              padding: "20px",
              marginBottom: "28px",
              border: "1px solid rgba(244,162,97,0.2)",
            }}>
              <p style={{ fontSize: "13px", fontWeight: "700", color: "var(--navy)", marginBottom: "12px" }}>
                Resumo do agendamento:
              </p>
              {[
                { label: "Serviço", value: selectedServico?.nome },
                { label: "Animal", value: form.animal },
                { label: "Data", value: form.data },
                { label: "Horário", value: form.horario },
              ].map((item) => (
                <div key={item.label} style={{
                  display: "flex", justifyContent: "space-between",
                  fontSize: "14px", padding: "6px 0",
                  borderBottom: "1px solid rgba(0,0,0,0.06)",
                }}>
                  <span style={{ color: "var(--text-muted)" }}>{item.label}</span>
                  <span style={{ fontWeight: "600", color: "var(--navy)" }}>{item.value}</span>
                </div>
              ))}
            </div>

            {/* Form fields */}
            {[
              { field: "nome" as const, label: "Nome completo *", placeholder: "Maria Santos", type: "text" },
              { field: "telefone" as const, label: "Telefone / WhatsApp *", placeholder: "(85) 99999-9999", type: "tel" },
              { field: "email" as const, label: "E-mail *", placeholder: "maria@email.com", type: "email" },
            ].map((f) => (
              <div key={f.field} style={{ marginBottom: "18px" }}>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "var(--navy)", marginBottom: "8px" }}>
                  {f.label}
                </label>
                <input
                  type={f.type}
                  value={form[f.field]}
                  onChange={(e) => update(f.field, e.target.value)}
                  placeholder={f.placeholder}
                  style={{
                    width: "100%", padding: "12px 16px",
                    borderRadius: "12px",
                    border: "2px solid rgba(38,70,83,0.15)",
                    fontSize: "15px", fontFamily: "Georgia, serif",
                    outline: "none", background: "white",
                  }}
                />
              </div>
            ))}

            <div style={{ marginBottom: "28px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "var(--navy)", marginBottom: "8px" }}>
                Observações (opcional)
              </label>
              <textarea
                value={form.obs}
                onChange={(e) => update("obs", e.target.value)}
                placeholder="Alergias, comportamento especial, instruções..."
                rows={3}
                style={{
                  width: "100%", padding: "12px 16px",
                  borderRadius: "12px",
                  border: "2px solid rgba(38,70,83,0.15)",
                  fontSize: "14px", fontFamily: "Georgia, serif",
                  outline: "none", resize: "vertical",
                  background: "white",
                }}
              />
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => setStep(2)}
                style={{
                  flex: 1, padding: "16px",
                  background: "transparent",
                  color: "var(--navy)",
                  border: "2px solid rgba(38,70,83,0.2)",
                  borderRadius: "12px",
                  fontWeight: "600",
                  fontSize: "16px",
                  cursor: "pointer",
                  fontFamily: "Georgia, serif",
                }}
              >
                ← Voltar
              </button>
              <button
                disabled={!canSubmit}
                onClick={handleSubmit}
                style={{
                  flex: 2, padding: "16px",
                  background: canSubmit ? "var(--teal)" : "rgba(38,70,83,0.1)",
                  color: canSubmit ? "white" : "var(--text-muted)",
                  borderRadius: "12px",
                  border: "none",
                  fontWeight: "700",
                  fontSize: "16px",
                  cursor: canSubmit ? "pointer" : "not-allowed",
                  fontFamily: "Georgia, serif",
                }}
              >
                ✓ Confirmar Agendamento
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
