"use client";

import { useMemo, useState } from "react";
import { glossario } from "@/data/glossario";

export function GlossarioBusca() {
  const [busca, setBusca] = useState("");

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    const lista = q
      ? glossario.filter(
          (t) => t.termo.toLowerCase().includes(q) || t.definicao.toLowerCase().includes(q)
        )
      : glossario;
    return [...lista].sort((a, b) => a.termo.localeCompare(b.termo, "pt"));
  }, [busca]);

  return (
    <div>
      <input
        type="search"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar termo… (ex.: RAG, token, agente)"
        className="mb-6 w-full rounded-xl border border-noite-600 bg-noite-800 px-4 py-3 text-stone-100 placeholder-stone-500 outline-none focus:border-fenix-500"
        aria-label="Buscar no glossário"
      />
      <p className="mb-4 text-sm text-stone-500">
        {filtrados.length} termo{filtrados.length === 1 ? "" : "s"}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {filtrados.map((t) => (
          <div key={t.termo} className="rounded-xl border border-noite-700 bg-noite-800 p-4">
            <div className="mb-1 flex items-center justify-between gap-2">
              <h3 className="font-bold text-fenix-300">{t.termo}</h3>
              <span className="rounded-full bg-noite-700 px-2 py-0.5 text-[11px] text-stone-400">
                {t.categoria}
              </span>
            </div>
            <p className="text-sm text-stone-300">{t.definicao}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
