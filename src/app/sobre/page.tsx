import { equipe, depoimentos, horarios } from "@/data";
import Link from "next/link";

export default function SobrePage() {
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
          🐾 Sobre Nós
        </h1>
        <p style={{ color: "rgba(254,250,244,0.75)", fontSize: "17px" }}>
          Conheça a história da PataFeliz
        </p>
      </div>

      {/* Our story */}
      <section style={{ padding: "80px 24px", background: "var(--cream)" }}>
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }} className="about-grid">
          <div>
            <span style={{
              fontSize: "13px", fontWeight: "600", color: "var(--teal)",
              textTransform: "uppercase", letterSpacing: "2px",
            }}>
              Nossa História
            </span>
            <h2 style={{
              fontFamily: "Georgia, serif", fontSize: "36px",
              fontWeight: "bold", color: "var(--navy)", marginTop: "8px", marginBottom: "20px",
            }}>
              15 anos cuidando com amor
            </h2>
            <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "16px" }}>
              A PataFeliz nasceu em 2010 do sonho de Fernanda Lima, veterinária apaixonada por animais, que queria criar um espaço onde pets e tutores se sentissem acolhidos como em família.
            </p>
            <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "16px" }}>
              Começamos com uma pequena clínica no bairro Meireles, em Fortaleza. Hoje, somos referência em saúde e bem-estar animal no Ceará, com mais de 5.000 pets atendidos e uma equipe de profissionais especializados.
            </p>
            <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: "1.8" }}>
              Nossa missão é simples: proporcionar a melhor experiência possível para o seu pet e para você, com transparência, carinho e excelência técnica.
            </p>
          </div>

          {/* Visual */}
          <div style={{ position: "relative" }}>
            <div style={{
              background: "linear-gradient(135deg, var(--amber) 0%, var(--amber-dark) 100%)",
              borderRadius: "24px",
              padding: "48px",
              textAlign: "center",
            }}>
              <div style={{ fontSize: "80px", marginBottom: "24px" }}>🐾</div>
              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
              }}>
                {[
                  { num: "2010", label: "Fundação" },
                  { num: "5k+", label: "Pets atendidos" },
                  { num: "15+", label: "Anos de história" },
                  { num: "98%", label: "Clientes satisfeitos" },
                ].map((stat) => (
                  <div key={stat.num} style={{
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: "14px",
                    padding: "16px",
                  }}>
                    <div style={{
                      fontSize: "24px", fontWeight: "bold",
                      color: "var(--navy)", fontFamily: "Georgia, serif",
                    }}>
                      {stat.num}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--navy-light)", fontWeight: "600" }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "80px 24px", background: "var(--cream-dark)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "36px", fontWeight: "bold", color: "var(--navy)" }}>
              Nossos Valores
            </h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
          }}>
            {[
              { emoji: "❤️", titulo: "Amor pelos Animais", desc: "Cada pet que atendemos é tratado com o mesmo carinho que daríamos ao nosso próprio companheiro." },
              { emoji: "🔬", titulo: "Excelência Técnica", desc: "Profissionais constantemente atualizados com as melhores práticas da medicina veterinária." },
              { emoji: "🤝", titulo: "Transparência", desc: "Comunicamos claramente cada procedimento, custo e recomendação para que você decida com segurança." },
              { emoji: "🌱", titulo: "Responsabilidade", desc: "Comprometidos com produtos sustentáveis e práticas que respeitam o meio ambiente." },
            ].map((v) => (
              <div key={v.titulo} style={{
                background: "white",
                borderRadius: "20px",
                padding: "32px",
                textAlign: "center",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}>
                <div style={{ fontSize: "40px", marginBottom: "16px" }}>{v.emoji}</div>
                <h3 style={{
                  fontFamily: "Georgia, serif", fontSize: "18px",
                  fontWeight: "bold", color: "var(--navy)", marginBottom: "12px",
                }}>
                  {v.titulo}
                </h3>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: "1.6" }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "80px 24px", background: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{
              fontSize: "13px", fontWeight: "600", color: "var(--amber-dark)",
              textTransform: "uppercase", letterSpacing: "2px",
            }}>
              Nossa Equipe
            </span>
            <h2 style={{
              fontFamily: "Georgia, serif", fontSize: "36px",
              fontWeight: "bold", color: "var(--navy)", marginTop: "8px",
            }}>
              Profissionais apaixonados
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "24px",
          }}>
            {equipe.map((m) => (
              <div key={m.nome} className="card-hover" style={{
                background: "white",
                borderRadius: "20px",
                padding: "32px",
                textAlign: "center",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}>
                <div style={{
                  width: "80px", height: "80px",
                  background: "linear-gradient(135deg, var(--amber) 0%, var(--amber-dark) 100%)",
                  borderRadius: "50%",
                  margin: "0 auto 16px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "40px",
                }}>
                  {m.emoji}
                </div>
                <h3 style={{
                  fontFamily: "Georgia, serif", fontSize: "18px",
                  fontWeight: "bold", color: "var(--navy)", marginBottom: "6px",
                }}>
                  {m.nome}
                </h3>
                <div style={{
                  fontSize: "13px", fontWeight: "600",
                  color: "var(--amber-dark)", marginBottom: "8px",
                }}>
                  {m.cargo}
                </div>
                <div style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "8px" }}>
                  {m.especialidade}
                </div>
                <div style={{
                  fontSize: "12px", color: "var(--teal)",
                  background: "rgba(42,157,143,0.1)",
                  padding: "4px 12px", borderRadius: "999px",
                  display: "inline-block",
                }}>
                  {m.anos} anos de experiência
                </div>
                {m.crmv && (
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "8px" }}>
                    {m.crmv}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "80px 24px", background: "var(--navy)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{
              fontFamily: "Georgia, serif", fontSize: "36px",
              fontWeight: "bold", color: "var(--cream)",
            }}>
              O que dizem nossos clientes
            </h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}>
            {depoimentos.map((d) => (
              <div key={d.id} style={{
                background: "rgba(254,250,244,0.05)",
                borderRadius: "20px",
                padding: "28px",
                border: "1px solid rgba(244,162,97,0.2)",
              }}>
                <div style={{ fontSize: "18px", marginBottom: "12px" }}>
                  {"⭐".repeat(d.avaliacao)}
                </div>
                <p style={{
                  fontSize: "14px", color: "rgba(254,250,244,0.85)",
                  lineHeight: "1.7", marginBottom: "20px", fontStyle: "italic",
                }}>
                  "{d.texto}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "28px" }}>{d.avatar}</span>
                  <div>
                    <div style={{ fontWeight: "600", color: "var(--cream)", fontSize: "13px" }}>{d.nome}</div>
                    <div style={{ fontSize: "12px", color: "var(--amber)" }}>{d.pet}</div>
                    <div style={{ fontSize: "11px", color: "rgba(254,250,244,0.5)" }}>{d.servico}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
