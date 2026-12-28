import Link from "next/link";
import { ProgressoResumo } from "@/components/progresso-resumo";
import { buscarNoticias } from "@/lib/noticias";

export const revalidate = 3600;

const secoes = [
  {
    href: "/trilha",
    titulo: "📚 Trilha de aprendizado",
    descricao: "6 módulos, do zero aos agentes: fundamentos, LLMs, RAG, function calling, MCP e prática.",
  },
  {
    href: "/conexoes",
    titulo: "🔌 Conexões de IA",
    descricao: "Como IAs se conectam a APIs, bancos de dados, ferramentas e ao seu código — com exemplos reais.",
  },
  {
    href: "/glossario",
    titulo: "📖 Glossário",
    descricao: "33 termos essenciais explicados em uma frase: token, embedding, MCP, alucinação…",
  },
  {
    href: "/recursos",
    titulo: "🧰 Recursos",
    descricao: "Cursos gratuitos, documentações, newsletters e ferramentas para praticar.",
  },
];

export default async function Inicio() {
  const { noticias } = await buscarNoticias(4);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-fenix-600/40 bg-gradient-to-br from-noite-800 to-noite-900 p-8">
        <h1 className="mb-2 text-3xl font-black text-stone-100">
          Domine as <span className="text-fenix-500">IAs</span> e suas conexões
        </h1>
        <p className="max-w-2xl text-stone-400">
          Seu quartel-general pessoal para aprender inteligência artificial do fundamento à prática —
          e nunca mais ficar desatualizado. Estude pela trilha, consulte o glossário e cheque o radar todos os dias.
        </p>
      </section>

      <ProgressoResumo />

      <section className="grid gap-4 sm:grid-cols-2">
        {secoes.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="rounded-xl border border-noite-700 bg-noite-800 p-5 transition-colors hover:border-fenix-600"
          >
            <h2 className="mb-1 font-bold text-stone-100">{s.titulo}</h2>
            <p className="text-sm text-stone-400">{s.descricao}</p>
          </Link>
        ))}
      </section>

      <section>
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-lg font-bold text-stone-100">📡 Últimas do radar</h2>
          <Link href="/radar" className="text-sm text-fenix-400 hover:underline">
            Ver tudo →
          </Link>
        </div>
        {noticias.length === 0 ? (
          <p className="text-sm text-stone-500">
            Não foi possível carregar notícias agora. Abra o Radar para tentar novamente.
          </p>
        ) : (
          <ul className="space-y-2">
            {noticias.map((n) => (
              <li key={n.link} className="rounded-lg border border-noite-700 bg-noite-800 px-4 py-3">
                <a
                  href={n.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-stone-200 hover:text-fenix-400"
                >
                  {n.titulo}
                </a>
                <span className="ml-2 text-xs text-stone-500">{n.fonte}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
