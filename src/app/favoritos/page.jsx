"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";




export default function FavoritosPage() {
  const [lista, setLista] = useState([]);
  const router = useRouter();

  async function loadFavoritos() {
    const response = await fetch("/api/favoritos");
    const json = await response.json();
    setLista(json.favoritos || []);
  }

  useEffect(() => {
    loadFavoritos();
  }, []);

  async function removerFavorito(favoritoId) {
    if (!confirm("Tem certeza que deseja remover este favorito?")) return;

    const response = await fetch(`/api/favoritos/${favoritoId}`, {
      method: "DELETE",
    });

    const json = await response.json();

    if (json.sucesso) {
      loadFavoritos();
    }
  }

  return (
    <>
      <div className="container py-4 text-center">

        {/* 🔙 BOTÃO VOLTAR */}

          <div className="voltar-area">
          <button
            className="btn btn-light rounded-pill mb-3"
            onClick={() => router.push("/")}
          >
            ⬅ Voltar
          </button>
        </div>



        <h1 className="titulo-page">⭐ Favoritos</h1>

        {lista.length === 0 && (
          <p className="mensagem-vazio">
            Você ainda não favoritou nenhuma frase.
          </p>
        )}


      <div className="lista-favoritos">
  {lista.map((item) => (
    <div key={item.favorito_id} className="fav-card">
      
      {/* FRASE */}
      <p className="fav-frase">"{item.frase}"</p>

      {/* AUTOR + CATEGORIA */}
      <div className="fav-info">
        <p className="fav-autor">— {item.autor}</p>
        <span className="fav-categoria">{item.categoria}</span>
      </div>

      {/* BOTÃO REMOVER */}
      <button
        className="btn-remover"
        onClick={() => removerFavorito(item.favorito_id)}
      >
        🗑️ Remover
      </button>

    </div>
  ))}
</div>a


      </div>
    </>
  );
}
