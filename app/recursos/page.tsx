import type { Metadata } from "next";
import { recursos } from "@/data/recursos";

export const metadata: Metadata = { title: "Recursos — Fênix46" };

export default function Recursos() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-black text-stone-100">🧰 Recursos curados</h1>
      <p className="mb-6 text-stone-400">
        Só o que vale a pena: cursos gratuitos, documentações oficiais e as melhores fontes para se manter atualizado.
      </p>
      <div className="space-y-8">
        {recursos.map((cat) => (
          <section key={cat.categoria}>
            <h2 className="mb-3 text-lg font-bold text-fenix-300">{cat.categoria}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {cat.itens.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-noite-700 bg-noite-800 p-4 transition-colors hover:border-fenix-600"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <h3 className="font-medium text-stone-100">{r.titulo}</h3>
                    {r.gratuito && (
                      <span className="shrink-0 rounded-full bg-noite-700 px-2 py-0.5 text-[11px] text-emerald-400">
                        grátis
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-stone-400">{r.descricao}</p>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
