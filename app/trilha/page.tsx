import type { Metadata } from "next";
import { TrilhaChecklist } from "@/components/trilha-checklist";

export const metadata: Metadata = { title: "Trilha — Fênix46" };

export default function Trilha() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-black text-stone-100">📚 Trilha de aprendizado</h1>
      <p className="mb-6 text-stone-400">
        Siga os módulos em ordem. Marque cada aula ao concluir — seu progresso fica salvo neste navegador.
      </p>
      <TrilhaChecklist />
    </div>
  );
}
