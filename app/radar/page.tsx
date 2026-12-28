import type { Metadata } from "next";
import { buscarNoticias } from "@/lib/noticias";

export const metadata: Metadata = { title: "Radar — Fênix46" };
export const revalidate = 3600;

function formatarData(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function Radar() {
  const { noticias, fontesComErro } = await buscarNoticias(40);

  return (
    <div>
      <h1 className="mb-2 text-2xl font-black text-stone-100">📡 Radar de notícias</h1>
      <p className="mb-6 text-stone-400">
        O que está acontecendo em IA agora, direto das fontes oficiais e dos melhores analistas.
        A página se atualiza automaticamente a cada hora — basta voltar amanhã.
      </p>

      {fontesComErro.length > 0 && (
        <p className="mb-4 rounded-lg border border-noite-700 bg-noite-800 px-4 py-2 text-xs text-stone-500">
          Fontes indisponíveis nesta atualização: {fontesComErro.join(", ")}
        </p>
      )}

      {noticias.length === 0 ? (
        <p className="text-stone-500">Nenhuma fonte respondeu agora. Tente novamente em alguns minutos.</p>
      ) : (
        <ul className="space-y-3">
          {noticias.map((n) => (
            <li key={n.link} className="rounded-xl border border-noite-700 bg-noite-800 p-4">
              <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="rounded-full bg-noite-700 px-2 py-0.5 text-fenix-300">{n.fonte}</span>
                {n.data && <time dateTime={n.data}>{formatarData(n.data)}</time>}
              </div>
              <a
                href={n.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-stone-100 hover:text-fenix-400"
              >
                {n.titulo}
              </a>
              {n.resumo && <p className="mt-1 text-sm text-stone-400">{n.resumo}…</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
