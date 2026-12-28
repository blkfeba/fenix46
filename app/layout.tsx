import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fênix46 — Radar pessoal de IA",
  description:
    "Trilha de estudos, glossário, mapa de conexões e notícias para aprender tudo sobre IAs e se manter atualizado.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Nav />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-8 pt-4 text-center text-xs text-stone-600">
          Fênix46 — renasça mais inteligente todos os dias 🔥
        </footer>
      </body>
    </html>
  );
}
