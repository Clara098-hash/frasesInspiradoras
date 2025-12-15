"use client";

import { useEffect, useRef } from "react";

export default function YouTubePlayer({ videoId }) {
  const playerRef = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    // Evita recriar o player
    if (initialized.current) return;
    initialized.current = true;

    // Se a API já existe, cria direto
    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }

    // Carrega a API apenas uma vez
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);

    window.onYouTubeIframeAPIReady = createPlayer;

    function createPlayer() {
      playerRef.current = new window.YT.Player("yt-player", {
        height: "1",
        width: "1",
        videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          loop: 1,
          playlist: videoId,
          modestbranding: 1,
          disablekb: 1,
          rel: 0,
        },
      });
    }
  }, []);

  return (
    <div style={{ width: "1px", height: "1px", overflow: "hidden" }}>
      <div id="yt-player"></div>
    </div>
  );
}
