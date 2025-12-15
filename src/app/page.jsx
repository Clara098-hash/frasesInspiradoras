"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Header } from "../components/Header";
import { QuoteCard } from "../components/QuoteCard";
import { CategoryFilter } from "../components/CategoryFilter";
import YouTubePlayer from "../components/YouTubePlayer";

export default function Home() {
  const [data, setData] = useState(null);
  const [favorited, setFavorited] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [loading, setLoading] = useState(true);

  // Carregar frase do backend (com filtro de categoria)
  async function loadFrase(categoria = activeCategory) {
    setLoading(true);
    try {
      let url = "/api/frases";
      if (categoria && categoria !== "Todas") {
        url += `?categoria=${encodeURIComponent(categoria)}`;
      }

      const response = await fetch(url);
      const json = await response.json();

      if (!json.frase) {
        setData(null);
        alert("⚠️ Nenhuma frase encontrada para esta categoria!");
      } else {
        setData(json.frase);
        setFavorited(false);
      }
    } catch (err) {
      console.error("Erro ao carregar frase:", err);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  // Favoritar frase
  async function favoritarFrase() {
    if (!data?.id) return alert("Nenhuma frase carregada!");

    try {
      const response = await fetch("/api/favoritar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ frase_id: data.id }),
      });

      const json = await response.json();

      if (json.jaExiste) {
        setFavorited(true);
        return alert("❤️ Esta frase já está nos favoritos!");
      }

      if (json.sucesso) {
        setFavorited(true);
        return alert("❤️ Frase adicionada aos favoritos!");
      }
    } catch (err) {
      console.error("Erro ao favoritar:", err);
      alert("❌ Não foi possível favoritar a frase.");
    }
  }

  useEffect(() => {
    loadFrase();
  }, []);

  return (
    <>

      {/* Música */}
      <YouTubePlayer videoId="h3h035Eyz5A" />

      <motion.main
        className="container text-center py-4"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Header />

        {/* Categorias */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <CategoryFilter
            categories={[
              "Todas",
              "Motivação",
              "Sucesso",
              "Amor",
              "Sabedoria",
              "Coragem",
              "Felicidade",
            ]}
            active={activeCategory}
            onSelect={(cat) => {
              setActiveCategory(cat);
              loadFrase(cat);
            }}
          />
        </motion.div>

        {/* Loading */}
        {loading && <h3>Carregando frase...</h3>}

        {/* Quando carregar */}
        {data && !loading && (
          <QuoteCard
            quote={{
              id: data.id,
              text: data.frase,
              author: data.autor,
              category: data.categoria,
            }}
            isFavorited={favorited}
            onFavorite={favoritarFrase}
          />
        )}

        {/* Botões lado a lado */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          <motion.button
            whileHover={{ scale: 1.1, rotate: 1 }}
            whileTap={{ scale: 0.8 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="new-phrase-btn"
            onClick={() => loadFrase()}
          >
            🔄 Nova Frase
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 1 }}
            whileTap={{ scale: 0.8 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="new-phrase-btn"
            onClick={() => (window.location.href = "/favoritos")}
          >
            ⭐ Ver Favoritos
          </motion.button>
        </div>
      </motion.main>
    </>
  );
}
