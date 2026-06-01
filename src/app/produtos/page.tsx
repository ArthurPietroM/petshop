"use client";
import { useState } from "react";
import { produtos } from "@/data";

const categorias = ["Todos", "Alimentação", "Conforto", "Entretenimento", "Acessórios", "Higiene", "Saúde", "Transporte", "Habitat"];
const animais = ["Todos", "cachorro", "gato", "peixe", "pássaro"];

export default function ProdutosPage() {
  const [categoria, setCategoria] = useState("Todos");
  const [animal, setAnimal] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [ordenacao, setOrdenacao] = useState("destaque");
  const [cart, setCart] = useState<number[]>([]);

  const filtrados = produtos
    .filter((p) => {
      const matchCat = categoria === "Todos" || p.categoria === categoria;
      const matchAnimal = animal === "Todos" || p.animal === animal || p.animal === "todos";
      const matchBusca = p.nome.toLowerCase().includes(busca.toLowerCase()) ||
        p.categoria.toLowerCase().includes(busca.toLowerCase());
      return matchCat && matchAnimal && matchBusca;
    })
    .sort((a, b) => {
      if (ordenacao === "preco-asc") return a.preco - b.preco;
      if (ordenacao === "preco-desc") return b.preco - a.preco;
      if (ordenacao === "avaliacao") return b.avaliacao - a.avaliacao;
      return (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0);
    });

  const addToCart = (id: number) => setCart((prev) => [...prev, id]);

  return (
    <div>
      {/* Page Header */}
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
          🛒 Nossa Loja
        </h1>
        <p style={{ color: "rgba(254,250,244,0.75)", fontSize: "17px" }}>
          {produtos.length} produtos para o seu pet
        </p>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" }}>
        {/* Search & Sort */}
        <div style={{
          display: "flex", gap: "16px", marginBottom: "24px", flexWrap: "wrap",
        }}>
          <input
            type="text"
            placeholder="🔍 Buscar produtos..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            style={{
              flex: "1", minWidth: "200px",
              padding: "12px 16px",
              borderRadius: "12px",
              border: "2px solid rgba(38,70,83,0.15)",
              fontSize: "15px",
              fontFamily: "Georgia, serif",
              background: "white",
              outline: "none",
            }}
          />
          <select
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value)}
            style={{
              padding: "12px 16px",
              borderRadius: "12px",
              border: "2px solid rgba(38,70,83,0.15)",
              fontSize: "14px",
              fontFamily: "Georgia, serif",
              background: "white",
              cursor: "pointer",
            }}
          >
            <option value="destaque">Destaques</option>
            <option value="preco-asc">Menor preço</option>
            <option value="preco-desc">Maior preço</option>
            <option value="avaliacao">Melhor avaliado</option>
          </select>
        </div>

        {/* Category filters */}
        <div style={{ marginBottom: "16px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {categorias.map((c) => (
            <button
              key={c}
              onClick={() => setCategoria(c)}
              style={{
                padding: "8px 18px",
                borderRadius: "999px",
                border: "2px solid",
                borderColor: categoria === c ? "var(--navy)" : "rgba(38,70,83,0.2)",
                background: categoria === c ? "var(--navy)" : "white",
                color: categoria === c ? "var(--cream)" : "var(--text-muted)",
                fontWeight: "600",
                fontSize: "13px",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Animal filters */}
        <div style={{ marginBottom: "32px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {animais.map((a) => {
            const emoji = a === "cachorro" ? "🐕" : a === "gato" ? "🐈" : a === "peixe" ? "🐠" : a === "pássaro" ? "🦜" : "🐾";
            return (
              <button
                key={a}
                onClick={() => setAnimal(a)}
                style={{
                  padding: "6px 14px",
                  borderRadius: "999px",
                  border: "2px solid",
                  borderColor: animal === a ? "var(--amber)" : "rgba(244,162,97,0.3)",
                  background: animal === a ? "var(--amber)" : "transparent",
                  color: animal === a ? "var(--navy)" : "var(--text-muted)",
                  fontWeight: "600",
                  fontSize: "13px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {emoji} {a.charAt(0).toUpperCase() + a.slice(1)}
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "24px" }}>
          {filtrados.length} produto(s) encontrado(s)
        </p>

        {/* Product grid */}
        {filtrados.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
            <p style={{ fontSize: "17px" }}>Nenhum produto encontrado com esses filtros.</p>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "24px",
          }}>
            {filtrados.map((p) => {
              const inCart = cart.includes(p.id);
              return (
                <div key={p.id} className="card-hover" style={{
                  background: "white",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(0,0,0,0.05)",
                }}>
                  {/* Image */}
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
                        background: "#EF4444", color: "white",
                        fontSize: "12px", fontWeight: "700",
                        padding: "4px 10px", borderRadius: "999px",
                      }}>
                        -{p.desconto}%
                      </span>
                    )}
                    {p.estoque < 10 && (
                      <span style={{
                        position: "absolute", top: "12px", right: "12px",
                        background: "var(--amber)", color: "var(--navy)",
                        fontSize: "11px", fontWeight: "700",
                        padding: "4px 10px", borderRadius: "999px",
                      }}>
                        Últimas unidades!
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div style={{ padding: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px", marginBottom: "6px" }}>
                      <span style={{
                        fontSize: "11px", fontWeight: "600", color: "var(--teal)",
                        textTransform: "uppercase", letterSpacing: "0.5px",
                      }}>
                        {p.categoria}
                      </span>
                      <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                        {p.marca}
                      </span>
                    </div>

                    <h3 style={{
                      fontFamily: "Georgia, serif", fontSize: "16px",
                      fontWeight: "bold", color: "var(--navy)",
                      marginBottom: "8px", lineHeight: "1.3",
                    }}>
                      {p.nome}
                    </h3>

                    <p style={{
                      fontSize: "13px", color: "var(--text-muted)",
                      lineHeight: "1.5", marginBottom: "12px",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical" as const,
                      overflow: "hidden",
                    }}>
                      {p.descricao}
                    </p>

                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "16px" }}>
                      {"⭐".repeat(Math.floor(p.avaliacao))}
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                        {p.avaliacao} ({p.avaliacoes})
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ fontSize: "20px", fontWeight: "700", color: "var(--amber-dark)", fontFamily: "Georgia, serif" }}>
                          R$ {p.preco.toFixed(2).replace(".", ",")}
                        </div>
                        {p.precoOriginal && (
                          <div style={{ fontSize: "12px", color: "var(--text-muted)", textDecoration: "line-through" }}>
                            R$ {p.precoOriginal.toFixed(2).replace(".", ",")}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => addToCart(p.id)}
                        style={{
                          padding: "10px 20px",
                          background: inCart ? "var(--teal)" : "var(--navy)",
                          color: "var(--cream)",
                          borderRadius: "10px",
                          border: "none",
                          fontWeight: "600",
                          fontSize: "13px",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                      >
                        {inCart ? "✓ Adicionado" : "🛒 Comprar"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
