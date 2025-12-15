"use client";

import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useState, useEffect } from "react";

function explodeConfetti() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 }
  });
}

export function QuoteCard({ quote, resetFav, onFavorite }) {
  const [fav, setFav] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);

  // Toda vez que o usuário clicar em "Nova Frase"
  // o botão volta ao estado inicial (coração branco)
  useEffect(() => {
    setFav(false);
  }, [resetFav]);

  function createFloatingHeart() {
    const id = Date.now();
    setFloatingHearts(prev => [...prev, id]);

    setTimeout(() => {
      setFloatingHearts(prev => prev.filter(h => h !== id));
    }, 1500);
  }

  async function favoritar() {
    setFav(true);
    createFloatingHeart();
    explodeConfetti();

    // Chama função recebida do componente pai (Home)
    if (onFavorite) {
      onFavorite();
    }
  }

  return (
    <motion.div
      className="quote-box mx-auto position-relative"
      style={{ maxWidth: "900px" }}
      key={quote.text}
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Corações flutuando */}
      <AnimatePresence>
        {floatingHearts.map(id => (
          <motion.span
            key={id}
            initial={{ opacity: 0, y: 20, scale: 0.5 }}
            animate={{ opacity: 1, y: -80, scale: 1.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            style={{
              position: "absolute",
              color: "red",
              fontSize: "28px",
              left: `${Math.random() * 80}%`,
              top: "40%",
              pointerEvents: "none"
            }}
          >
            ❤️
          </motion.span>
        ))}
      </AnimatePresence>

      <p className="fs-4 mb-3">"{quote.text}"</p>
      <p className="fw-semibold">— {quote.author}</p>
      <span className="badge bg-success mt-2">{quote.category}</span>

      <div className="d-flex gap-3 mt-4 justify-content-center">

        {/* FAVORITAR - ÚNICO BOTÃO */}
        <motion.button
          onClick={favoritar}
          whileTap={{ scale: 0.3 }}
          animate={{ scale: fav ? [1, 1.5, 1] : 1 }}
          transition={{ duration: 0.4 }}
          className="border rounded-pill px-4 d-flex align-items-center gap-2"
          style={{
            fontSize: "18px",
            fontWeight: "600",
            color: fav ? "#e11b95ff" : "#e10dbbff",
            background: "rgb(240, 157, 192)", // 🔥 IGUAL CATEGORIA
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(236, 164, 8, 1)"
          }}

        >
          {fav ? "❤️" : "🤍"} Favoritar
        </motion.button>

        {/* COPIAR */}
        <motion.button
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.85 }}
         className="border rounded-pill px-4"
         style={{
          background: "rgb(240, 157, 192)", // 🔥 IGUAL CATEGORIA
          backdropFilter: "blur(6px)",
          color: "#e10dbbff",
          border: "1px solid rgba(255,255,255,0.3)",
          fontWeight: "600"
        }}

          onClick={() => {
            navigator.clipboard.writeText(quote.text);
            explodeConfetti();
          }}
        >
          ⧉ Copiar
        </motion.button>

      </div>

    </motion.div>
  );
}
