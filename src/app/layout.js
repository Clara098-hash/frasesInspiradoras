import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import YouTubePlayer from "../components/YouTubePlayer";

export const metadata = {
  title: "Frases Motivacionais",
  description: "Gerador de frases motivacionais",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        {/* 🎵 Música em TODAS as páginas */}
        <YouTubePlayer videoId="h3h035Eyz5A" />
        {children}
      </body>
    </html>
  );
}
