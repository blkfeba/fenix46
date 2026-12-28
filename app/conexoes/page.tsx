import type { Metadata } from "next";
import { conexoes } from "@/data/conexoes";

export const metadata: Metadata = { title: "Conexões — Fênix46" };

export default function Conexoes() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-black text-stone-100">🔌 Como as IAs se conectam</h1>
      <p className="mb-6 max-w-3xl text-stone-400">
        IA sozinha só gera texto. O poder real aparece quando ela se conecta a dados, ferramentas e sistemas.
        Estes são os 6 padrões de conexão que dominam o mercado — do mais simples ao mais autônomo.
      </p>
      <div className="space-y-6">
        {conexoes.map((c, i) => (
          <section key={c.id} className="rounded-xl border border-noite-700 bg-noite-800 p-6">
            <h2 className="mb-3 text-lg font-bold text-fenix-300">
              <span className="mr-2 text-stone-500">{String(i + 1).padStart(2, "0")}</span>
              {c.titulo}
            </h2>
            <p className="mb-3 text-sm text-stone-300">{c.oQueE}</p>
            <div className="mb-3 rounded-lg bg-noite-900 p-3 text-sm text-stone-400">
              <span className="font-semibold text-stone-300">Fluxo: </span>
              {c.comoConecta}
            </div>
            {c.exemplo && (
              <pre className="mb-3 overflow-x-auto rounded-lg bg-noite-900 p-3 text-xs leading-relaxed text-fenix-300">
                <code>{c.exemplo}</code>
              </pre>
            )}
            <div className="flex flex-wrap gap-3">
              {c.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-fenix-400 hover:underline"
                >
                  {l.rotulo} ↗
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
