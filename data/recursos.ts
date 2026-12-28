export type Recurso = {
  titulo: string;
  url: string;
  descricao: string;
  gratuito: boolean;
};

export type CategoriaRecursos = {
  categoria: string;
  itens: Recurso[];
};

export const recursos: CategoriaRecursos[] = [
  {
    categoria: "Cursos e guias",
    itens: [
      { titulo: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course", descricao: "Curso gratuito e clássico de fundamentos de machine learning.", gratuito: true },
      { titulo: "Hugging Face Learn", url: "https://huggingface.co/learn", descricao: "Cursos gratuitos de LLMs, agentes, NLP e deep learning.", gratuito: true },
      { titulo: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/pt", descricao: "Guia completo de prompting, em português.", gratuito: true },
      { titulo: "DeepLearning.AI Short Courses", url: "https://www.deeplearning.ai/short-courses/", descricao: "Cursos curtos com criadores das principais ferramentas de IA.", gratuito: true },
      { titulo: "Neural Networks: Zero to Hero (Karpathy)", url: "https://karpathy.ai/zero-to-hero.html", descricao: "Construa redes neurais do zero em vídeo, do bigrama ao GPT.", gratuito: true },
    ],
  },
  {
    categoria: "Documentação essencial",
    itens: [
      { titulo: "Supabase AI & Vector", url: "https://supabase.com/docs/guides/ai", descricao: "RAG e embeddings no Postgres com pgvector.", gratuito: true },
      { titulo: "Model Context Protocol", url: "https://modelcontextprotocol.io/", descricao: "Especificação e tutoriais do padrão MCP.", gratuito: true },
      { titulo: "Vercel AI SDK", url: "https://sdk.vercel.ai/docs", descricao: "SDK para chat, streaming e agentes em Next.js.", gratuito: true },
      { titulo: "Anthropic Docs", url: "https://docs.anthropic.com/", descricao: "API Claude, tool use, visão e guias de engenharia.", gratuito: true },
      { titulo: "OpenAI Platform", url: "https://platform.openai.com/docs", descricao: "API GPT, embeddings, function calling e visão.", gratuito: true },
    ],
  },
  {
    categoria: "Para se manter atualizado",
    itens: [
      { titulo: "Simon Willison's Weblog", url: "https://simonwillison.net/", descricao: "Análises práticas e diárias sobre LLMs por um dos melhores engenheiros da área.", gratuito: true },
      { titulo: "The Batch (DeepLearning.AI)", url: "https://www.deeplearning.ai/the-batch/", descricao: "Newsletter semanal com o que importa em IA, sem hype.", gratuito: true },
      { titulo: "Import AI (Jack Clark)", url: "https://importai.substack.com/", descricao: "Newsletter semanal de um cofundador da Anthropic.", gratuito: true },
      { titulo: "Hugging Face Blog", url: "https://huggingface.co/blog", descricao: "Novidades do ecossistema aberto: modelos, datasets e ferramentas.", gratuito: true },
      { titulo: "Papers with Code / Trending", url: "https://paperswithcode.com/", descricao: "Pesquisas novas com código disponível.", gratuito: true },
      { titulo: "LMArena Leaderboard", url: "https://lmarena.ai/", descricao: "Ranking de modelos por votação humana às cegas — quem está melhor de verdade.", gratuito: true },
    ],
  },
  {
    categoria: "Ferramentas para praticar",
    itens: [
      { titulo: "Ollama", url: "https://ollama.com/", descricao: "Rode modelos abertos (Llama, Qwen, DeepSeek) na sua máquina.", gratuito: true },
      { titulo: "Google AI Studio", url: "https://aistudio.google.com/", descricao: "Teste Gemini de graça e gere chaves de API.", gratuito: true },
      { titulo: "Hugging Face Spaces", url: "https://huggingface.co/spaces", descricao: "Milhares de demos de IA para testar e clonar.", gratuito: true },
      { titulo: "TensorFlow Playground", url: "https://playground.tensorflow.org/", descricao: "Visualize redes neurais aprendendo no navegador.", gratuito: true },
    ],
  },
];
