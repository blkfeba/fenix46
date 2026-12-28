"use client";

import { useEffect, useState } from "react";
import { trilha, totalAulas } from "@/data/trilha";
import { lerProgresso, salvarProgresso } from "@/lib/progresso";

export function TrilhaChecklist() {
  const [concluidas, setConcluidas] = useState<string[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    setConcluidas(lerProgresso());
    setCarregado(true);
  }, []);

  function alternar(id: string) {
    const novas = concluidas.includes(id)
      ? concluidas.filter((x) => x !== id)
      : [...concluidas, id];
    setConcluidas(novas);
    salvarProgresso(novas);
  }

  const pct = Math.round((concluidas.length / totalAulas) * 100);

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-noite-700 bg-noite-800 p-4">
        <div className="mb-2 flex items-baseline justify-between text-sm">
          <span className="text-stone-300">
            {carregado ? `${concluidas.length} de ${totalAulas} aulas concluídas` : "Carregando progresso…"}
          </span>
          <span className="font-bold text-fenix-400">{carregado ? pct : 0}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-noite-700">
          <div
            className="h-full rounded-full bg-fenix-500 transition-all"
            style={{ width: `${carregado ? pct : 0}%` }}
          />
        </div>
      </div>

      {trilha.map((modulo) => {
        const feitas = modulo.aulas.filter((a) => concluidas.includes(a.id)).length;
        return (
          <section key={modulo.id} className="rounded-xl border border-noite-700 bg-noite-800 p-5">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-stone-100">{modulo.titulo}</h2>
              <span className="rounded-full bg-noite-700 px-3 py-0.5 text-xs text-fenix-300">
                {modulo.nivel} · {feitas}/{modulo.aulas.length}
              </span>
            </div>
            <p className="mb-4 text-sm text-stone-400">{modulo.descricao}</p>
            <ul className="space-y-3">
              {modulo.aulas.map((aula) => {
                const feita = concluidas.includes(aula.id);
                return (
                  <li key={aula.id} className="flex gap-3">
                    <input
                      type="checkbox"
                      id={aula.id}
                      checked={feita}
                      onChange={() => alternar(aula.id)}
                      className="mt-1 h-4 w-4 shrink-0 accent-fenix-500"
                      aria-label={`Marcar "${aula.titulo}" como concluída`}
                    />
                    <div>
                      <label
                        htmlFor={aula.id}
                        className={`cursor-pointer font-medium ${feita ? "text-stone-500 line-through" : "text-stone-200"}`}
                      >
                        {aula.titulo}
                      </label>
                      <p className="text-sm text-stone-400">{aula.descricao}</p>
                      {aula.link && (
                        <a
                          href={aula.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-fenix-400 hover:underline"
                        >
                          Material de estudo ↗
                        </a>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
