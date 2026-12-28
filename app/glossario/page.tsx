import type { Metadata } from "next";
import { GlossarioBusca } from "@/components/glossario-busca";

export const metadata: Metadata = { title: "Glossário — Fênix46" };

export default function Glossario() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-black text-stone-100">📖 Glossário de IA</h1>
      <p className="mb-6 text-stone-400">
        Os termos que aparecem em todo artigo e conversa sobre IA, explicados sem enrolação.
      </p>
      <GlossarioBusca />
    </div>
  );
}
