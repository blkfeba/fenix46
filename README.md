# 🔥 Fênix46

Radar pessoal de aprendizado em IA: trilha de estudos, glossário, mapa de conexões de IA e notícias sempre atualizadas.

## O que tem dentro

| Página | O que faz |
|---|---|
| `/` | Painel com seu progresso e as últimas notícias |
| `/trilha` | 6 módulos de estudo (fundamentos → LLMs → RAG → agentes → MCP → prática) com checklist salvo no navegador |
| `/conexoes` | Como IAs se conectam a APIs, bancos, ferramentas e código — com exemplos |
| `/glossario` | 33 termos essenciais de IA com busca |
| `/radar` | Notícias agregadas por RSS de OpenAI, Google AI, Hugging Face, MIT Tech Review, TechCrunch, The Verge, Simon Willison e arXiv — atualiza a cada hora |
| `/recursos` | Cursos gratuitos, docs oficiais, newsletters e ferramentas |

## Rodando localmente

Requisitos: Node.js 20+

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Stack

- [Next.js 15](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [rss-parser](https://www.npmjs.com/package/rss-parser) para o radar de notícias
- Progresso de estudo salvo em `localStorage` (por navegador)

## Estrutura

```
app/          páginas (App Router)
components/   Nav, checklist da trilha, busca do glossário, resumo de progresso
data/         conteúdo editável: trilha, glossário, conexões, recursos, fontes RSS
lib/          agregador de notícias e persistência de progresso
```

Para adicionar uma fonte de notícias, edite `data/fontes.ts`. Para novas aulas ou termos, edite `data/trilha.ts` e `data/glossario.ts`.

## Roadmap

- [ ] Login com Supabase para sincronizar progresso entre dispositivos
- [ ] Resumo diário das notícias gerado por LLM
- [ ] Favoritos e anotações por aula
- [ ] Busca semântica no glossário com pgvector

## CI

Todo push e PR na `main` roda o build via GitHub Actions (`.github/workflows/ci.yml`).
