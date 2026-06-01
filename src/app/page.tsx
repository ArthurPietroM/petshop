import Link from "next/link";
import { produtos, servicos, depoimentos } from "@/data";

export default function HomePage() {
  const destaques = produtos.filter((p) => p.destaque).slice(0, 4);

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 60%, #3a6b7a 100%)",
        padding: "80px 24px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative circles */}
        <div style={{
          position: "absolute", top: "-80px", right: "-80px",
          width: "400px", height: "400px",
          background: "rgba(244,162,97,0.08)",
          borderRadius: "50%",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "-60px", left: "-60px",
          width: "300px", height: "300px",
          background: "rgba(42,157,143,0.08)",
          borderRadius: "50%",
          pointerEvents: "none",
        }} />

        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "40px",
          alignItems: "center",
          position: "relative",
        }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(244,162,97,0.15)",
              padding: "6px 16px", borderRadius: "999px",
              marginBottom: "24px",
              border: "1px solid rgba(244,162,97,0.3)",
            }}>
              <span style={{ fontSize: "14px" }}>⭐</span>
              <span style={{ color: "var(--amber)", fontSize: "13px", fontWeight: "600" }}>
                +5.000 pets felizes em Fortaleza
              </span>
            </div>

            <h1 style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(36px, 6vw, 64px)",
              fontWeight: "bold",
              color: "var(--cream)",
              lineHeight: "1.15",
              marginBottom: "20px",
            }}>
              Cuidado e amor<br />
              <span style={{ color: "var(--amber)" }}>para o seu pet</span> 🐾
            </h1>

            <p style={{
              fontSize: "18px",
              color: "rgba(254,250,244,0.8)",
              lineHeight: "1.6",
              marginBottom: "36px",
              maxWidth: "520px",
            }}>
              Produtos premium, serviços veterinários, banho & tosa e hotel para pets — tudo que você precisa em um só lugar.
            </p>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Link href="/agendamento" style={{
                padding: "14px 32px",
                background: "var(--amber)",
                color: "var(--navy)",
                borderRadius: "12px",
                textDecoration: "none",
                fontWeight: "700",
                fontSize: "16px",
                fontFamily: "Georgia, serif",
                transition: "transform 0.2s, box-shadow 0.2s",
                boxShadow: "0 4px 20px rgba(244,162,97,0.4)",
              }}>
                Agendar Serviço
              </Link>
              <Link href="/produtos" style={{
                padding: "14px 32px",
                background: "transparent",
                color: "var(--cream)",
                borderRadius: "12px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "16px",
                fontFamily: "Georgia, serif",
                border: "2px solid rgba(254,250,244,0.4)",
              }}>
                Ver Produtos
              </Link>
            </div>

            {/* Stats */}
            <div style={{
              display: "flex", gap: "32px", marginTop: "48px", flexWrap: "wrap",
            }}>
              {[
                { num: "15+", label: "Anos de experiência" },
                { num: "5k+", label: "Pets atendidos" },
                { num: "98%", label: "Satisfação" },
              ].map((stat) => (
                <div key={stat.num}>
                  <div style={{ fontSize: "28px", fontWeight: "bold", color: "var(--amber)", fontFamily: "Georgia, serif" }}>
                    {stat.num}
                  </div>
                  <div style={{ fontSize: "13px", color: "rgba(254,250,244,0.6)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div style={{
            fontSize: "120px",
            lineHeight: "1",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }} className="hero-emojis">
            <span style={{ animation: "float 3s ease-in-out infinite" }}>🐕</span>
            <span style={{ fontSize: "80px", animation: "float 3s ease-in-out infinite 0.5s" }}>🐈</span>
            <span style={{ fontSize: "60px", animation: "float 3s ease-in-out infinite 1s" }}>🐠</span>
          </div>
        </div>

        <style>{`
          @media (max-width: 640px) {
            .hero-emojis { display: none !important; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
          }
        `}</style>
      </section>

      {/* ── SERVICES STRIP ── */}
      <section style={{
        background: "var(--amber)",
        padding: "20px 24px",
        overflow: "hidden",
      }}>
        <div style={{
          display: "flex", gap: "40px", justifyContent: "center",
          flexWrap: "wrap", maxWidth: "1200px", margin: "0 auto",
        }}>
          {["🛁 Banho & Tosa", "🩺 Veterinário", "🏨 Hotel Pet", "🎓 Adestramento", "💉 Vacinação", "🛒 Loja Online"].map((item) => (
            <span key={item} style={{
              fontSize: "14px", fontWeight: "600",
              color: "var(--navy)",
              display: "flex", alignItems: "center", gap: "6px",
              whiteSpace: "nowrap",
            }}>
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ── SERVICES CARDS ── */}
      <section style={{ padding: "80px 24px", background: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{
              fontSize: "13px", fontWeight: "600", color: "var(--teal)",
              textTransform: "uppercase", letterSpacing: "2px",
            }}>
              Nossos Serviços
            </span>
            <h2 style={{
              fontFamily: "Georgia, serif", fontSize: "36px",
              fontWeight: "bold", color: "var(--navy)", marginTop: "8px",
            }}>
              Tudo para o seu pet
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}>
            {servicos.slice(0, 3).map((s) => (
              <div key={s.id} className="card-hover" style={{
                background: "white",
                borderRadius: "20px",
                padding: "32px",
                boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
                border: "1px solid rgba(0,0,0,0.05)",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0,
                  height: "4px",
                  background: s.cor,
                }} />
                <div style={{
                  width: "56px", height: "56px",
                  background: `${s.cor}18`,
                  borderRadius: "14px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "28px",
                  marginBottom: "16px",
                }}>
                  {s.emoji}
                </div>
                {s.popular && (
                  <span style={{
                    position: "absolute", top: "16px", right: "16px",
                    background: "var(--amber)",
                    color: "var(--navy)",
                    fontSize: "11px", fontWeight: "700",
                    padding: "4px 10px", borderRadius: "999px",
                    textTransform: "uppercase", letterSpacing: "0.5px",
                  }}>
                    Popular
                  </span>
                )}
                <h3 style={{
                  fontFamily: "Georgia, serif", fontSize: "20px",
                  fontWeight: "bold", color: "var(--navy)", marginBottom: "8px",
                }}>
                  {s.nome}
                </h3>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: "1.6", marginBottom: "16px" }}>
                  {s.descricao}
                </p>
                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <span style={{ fontSize: "15px", fontWeight: "700", color: s.cor }}>
                    {s.preco}
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                    ⏱ {s.duracao}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <Link href="/servicos" style={{
              padding: "12px 32px",
              background: "transparent",
              color: "var(--navy)",
              border: "2px solid var(--navy)",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: "600",
              fontFamily: "Georgia, serif",
              fontSize: "15px",
            }}>
              Ver todos os serviços →
            </Link>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section style={{ padding: "80px 24px", background: "var(--cream-dark)" }} className="paw-pattern">
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{
              fontSize: "13px", fontWeight: "600", color: "var(--amber-dark)",
              textTransform: "uppercase", letterSpacing: "2px",
            }}>
              Produtos em Destaque
            </span>
            <h2 style={{
              fontFamily: "Georgia, serif", fontSize: "36px",
              fontWeight: "bold", color: "var(--navy)", marginTop: "8px",
            }}>
              Escolhas dos nossos clientes
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "24px",
          }}>
            {destaques.map((p) => (
              <div key={p.id} className="card-hover" style={{
                background: "white",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
              }}>
                {/* Product image area */}
                <div style={{
                  background: "linear-gradient(135deg, var(--cream-dark) 0%, var(--cream) 100%)",
                  height: "160px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "64px",
                  position: "relative",
                }}>
                  {p.imagem}
                  {p.desconto > 0 && (
                    <span style={{
                      position: "absolute", top: "12px", left: "12px",
                      background: "#EF4444",
                      color: "white",
                      fontSize: "12px", fontWeight: "700",
                      padding: "4px 10px", borderRadius: "999px",
                    }}>
                      -{p.desconto}%
                    </span>
                  )}
                </div>
                <div style={{ padding: "20px" }}>
                  <span style={{
                    fontSize: "11px", fontWeight: "600", color: "var(--teal)",
                    textTransform: "uppercase", letterSpacing: "0.5px",
                  }}>
                    {p.categoria}
                  </span>
                  <h3 style={{
                    fontFamily: "Georgia, serif", fontSize: "16px",
                    fontWeight: "bold", color: "var(--navy)",
                    margin: "6px 0 8px",
                  }}>
                    {p.nome}
                  </h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "12px" }}>
                    {"⭐".repeat(Math.floor(p.avaliacao))}
                    <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                      ({p.avaliacoes})
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "space-between" }}>
                    <div>
                      <span style={{
                        fontSize: "20px", fontWeight: "700", color: "var(--amber-dark)",
                        fontFamily: "Georgia, serif",
                      }}>
                        R$ {p.preco.toFixed(2).replace(".", ",")}
                      </span>
                      {p.precoOriginal && (
                        <div style={{ fontSize: "12px", color: "var(--text-muted)", textDecoration: "line-through" }}>
                          R$ {p.precoOriginal.toFixed(2).replace(".", ",")}
                        </div>
                      )}
                    </div>
                    <button style={{
                      padding: "8px 16px",
                      background: "var(--navy)",
                      color: "var(--cream)",
                      borderRadius: "10px",
                      border: "none",
                      fontWeight: "600",
                      fontSize: "13px",
                      cursor: "pointer",
                    }}>
                      🛒
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <Link href="/produtos" style={{
              padding: "12px 32px",
              background: "var(--navy)",
              color: "var(--cream)",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: "600",
              fontFamily: "Georgia, serif",
              fontSize: "15px",
            }}>
              Ver todos os produtos →
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "80px 24px", background: "var(--navy)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{
              fontSize: "13px", fontWeight: "600", color: "var(--amber)",
              textTransform: "uppercase", letterSpacing: "2px",
            }}>
              Depoimentos
            </span>
            <h2 style={{
              fontFamily: "Georgia, serif", fontSize: "36px",
              fontWeight: "bold", color: "var(--cream)", marginTop: "8px",
            }}>
              O que nossos clientes dizem
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}>
            {depoimentos.slice(0, 3).map((d) => (
              <div key={d.id} style={{
                background: "rgba(254,250,244,0.05)",
                borderRadius: "20px",
                padding: "28px",
                border: "1px solid rgba(244,162,97,0.2)",
              }}>
                <div style={{ fontSize: "20px", marginBottom: "12px" }}>
                  {"⭐".repeat(d.avaliacao)}
                </div>
                <p style={{
                  fontSize: "15px", color: "rgba(254,250,244,0.85)",
                  lineHeight: "1.7", marginBottom: "20px",
                  fontStyle: "italic",
                }}>
                  "{d.texto}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "32px" }}>{d.avatar}</span>
                  <div>
                    <div style={{ fontWeight: "600", color: "var(--cream)", fontSize: "14px" }}>
                      {d.nome}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--amber)" }}>
                      {d.pet}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding: "80px 24px",
        background: "linear-gradient(135deg, var(--amber) 0%, var(--amber-dark) 100%)",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🐾</div>
          <h2 style={{
            fontFamily: "Georgia, serif", fontSize: "36px",
            fontWeight: "bold", color: "var(--navy)", marginBottom: "16px",
          }}>
            Pronto para cuidar do seu pet?
          </h2>
          <p style={{
            fontSize: "17px", color: "var(--navy-light)",
            lineHeight: "1.6", marginBottom: "32px",
          }}>
            Agende agora e dê ao seu melhor amigo o cuidado que ele merece!
          </p>
          <Link href="/agendamento" style={{
            padding: "16px 40px",
            background: "var(--navy)",
            color: "var(--cream)",
            borderRadius: "14px",
            textDecoration: "none",
            fontWeight: "700",
            fontSize: "17px",
            fontFamily: "Georgia, serif",
            boxShadow: "0 8px 24px rgba(38,70,83,0.35)",
          }}>
            Agendar Agora →
          </Link>
        </div>
      </section>
    </div>
  );
}
