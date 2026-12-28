export type Aula = {
  id: string;
  titulo: string;
  descricao: string;
  link?: string;
};

export type Modulo = {
  id: string;
  titulo: string;
  descricao: string;
  nivel: "Iniciante" | "Intermediário" | "Avançado";
  aulas: Aula[];
};

export const trilha: Modulo[] = [
  {
    id: "fundamentos",
    titulo: "1. Fundamentos de IA",
    descricao: "O que é IA, machine learning e deep learning — a base de tudo.",
    nivel: "Iniciante",
    aulas: [
      {
        id: "fund-o-que-e",
        titulo: "O que é IA, ML e Deep Learning",
        descricao:
          "IA é o campo geral; ML é aprender padrões a partir de dados; deep learning usa redes neurais profundas. Entenda a diferença antes de tudo.",
        link: "https://developers.google.com/machine-learning/crash-course",
      },
      {
        id: "fund-redes-neurais",
        titulo: "Como redes neurais aprendem",
        descricao:
          "Neurônios, camadas, pesos e treinamento por retropropagação. Visualize com a playground do TensorFlow.",
        link: "https://playground.tensorflow.org/",
      },
      {
        id: "fund-transformers",
        titulo: "A arquitetura Transformer",
        descricao:
          "A base de todos os LLMs modernos (GPT, Claude, Gemini, Llama). Atenção é o mecanismo central.",
        link: "https://arxiv.org/abs/1706.03762",
      },
      {
        id: "fund-tokens",
        titulo: "Tokens e janelas de contexto",
        descricao:
          "Modelos não leem palavras, leem tokens. A janela de contexto limita quanto o modelo 'enxerga' de uma vez.",
        link: "https://platform.openai.com/tokenizer",
      },
    ],
  },
  {
    id: "llms",
    titulo: "2. LLMs e Engenharia de Prompt",
    descricao: "Como usar bem os modelos de linguagem no dia a dia.",
    nivel: "Iniciante",
    aulas: [
      {
        id: "llm-panorama",
        titulo: "Panorama dos modelos",
        descricao:
          "GPT (OpenAI), Claude (Anthropic), Gemini (Google), Llama (Meta), Qwen (Alibaba), DeepSeek. Abertos vs. proprietários.",
        link: "https://huggingface.co/spaces/lmarena-ai/chatbot-arena-leaderboard",
      },
      {
        id: "llm-prompting",
        titulo: "Técnicas de prompting",
        descricao:
          "Instruções claras, exemplos (few-shot), cadeia de pensamento e divisão de tarefas. A habilidade nº 1 para usar IA.",
        link: "https://www.promptingguide.ai/pt",
      },
      {
        id: "llm-parametros",
        titulo: "Temperatura, top-p e alucinações",
        descricao:
          "Parâmetros de geração controlam criatividade vs. precisão. Saiba por que modelos inventam fatos e como mitigar.",
        link: "https://platform.openai.com/docs/guides/text-generation",
      },
      {
        id: "llm-multimodal",
        titulo: "Multimodalidade",
        descricao:
          "Modelos que entendem imagens, áudio e vídeo além de texto — e o que isso habilita em apps.",
        link: "https://platform.openai.com/docs/guides/vision",
      },
    ],
  },
  {
    id: "rag",
    titulo: "3. Embeddings e RAG",
    descricao: "Conecte a IA aos SEUS dados — a integração mais usada do mercado.",
    nivel: "Intermediário",
    aulas: [
      {
        id: "rag-embeddings",
        titulo: "O que são embeddings",
        descricao:
          "Textos viram vetores numéricos; significados parecidos ficam próximos no espaço vetorial. É assim que a busca semântica funciona.",
        link: "https://platform.openai.com/docs/guides/embeddings",
      },
      {
        id: "rag-pgvector",
        titulo: "Bancos vetoriais e Supabase pgvector",
        descricao:
          "Guarde embeddings no Postgres com a extensão pgvector e faça busca por similaridade direto no Supabase.",
        link: "https://supabase.com/docs/guides/ai",
      },
      {
        id: "rag-pipeline",
        titulo: "Pipeline RAG completo",
        descricao:
          "Recuperação + geração: chunking dos documentos → embeddings → busca → contexto no prompt → resposta fundamentada.",
        link: "https://supabase.com/docs/guides/ai/rag-with-permissions",
      },
      {
        id: "rag-avaliacao",
        titulo: "Avaliando qualidade do RAG",
        descricao:
          "Métricas de recuperação e fidelidade da resposta. Chunking ruim = resposta ruim.",
        link: "https://docs.ragas.io/",
      },
    ],
  },
  {
    id: "agentes",
    titulo: "4. Agentes e Function Calling",
    descricao: "Quando a IA deixa de só responder e passa a agir.",
    nivel: "Intermediário",
    aulas: [
      {
        id: "agent-function-calling",
        titulo: "Function calling / tool use",
        descricao:
          "O modelo pede para executar funções do seu app (buscar no banco, enviar e-mail) e usa o resultado para responder.",
        link: "https://platform.openai.com/docs/guides/function-calling",
      },
      {
        id: "agent-loop",
        titulo: "O loop de um agente",
        descricao:
          "Planejar → usar ferramenta → observar resultado → repetir até concluir. É o padrão por trás de agentes de código e assistentes.",
        link: "https://www.anthropic.com/engineering/building-effective-agents",
      },
      {
        id: "agent-frameworks",
        titulo: "Frameworks de agentes",
        descricao:
          "LangGraph, CrewAI, Vercel AI SDK, OpenAI Agents SDK. Quando usar framework vs. código próprio.",
        link: "https://sdk.vercel.ai/docs",
      },
      {
        id: "agent-riscos",
        titulo: "Limites, custos e segurança de agentes",
        descricao:
          "Loops infinitos, custo por token, prompt injection e permissões mínimas. Regras antes de dar autonomia.",
        link: "https://simonwillison.net/tags/prompt-injection/",
      },
    ],
  },
  {
    id: "mcp",
    titulo: "5. MCP e Integrações",
    descricao: "O padrão que conecta IAs a qualquer ferramenta — como Supabase e GitHub.",
    nivel: "Intermediário",
    aulas: [
      {
        id: "mcp-o-que-e",
        titulo: "O que é o Model Context Protocol (MCP)",
        descricao:
          "Protocolo aberto da Anthropic que padroniza como apps de IA descobrem e usam ferramentas externas. É o 'USB-C das IAs'.",
        link: "https://modelcontextprotocol.io/",
      },
      {
        id: "mcp-servidores",
        titulo: "Servidores MCP prontos",
        descricao:
          "Supabase, GitHub, Slack, bancos de dados... Conecte um servidor MCP e a IA passa a operar esses serviços.",
        link: "https://github.com/modelcontextprotocol/servers",
      },
      {
        id: "mcp-proprio",
        titulo: "Criando seu próprio servidor MCP",
        descricao:
          "Exponha as funções do seu app como ferramentas MCP com os SDKs oficiais (TypeScript/Python).",
        link: "https://modelcontextprotocol.io/quickstart/server",
      },
      {
        id: "mcp-apis",
        titulo: "APIs de IA no seu app",
        descricao:
          "Chame modelos direto via REST/SDK: chat, streaming, visão e embeddings. A conexão mais básica e poderosa.",
        link: "https://sdk.vercel.ai/docs/foundations/overview",
      },
    ],
  },
  {
    id: "pratica",
    titulo: "6. IA na Prática e Futuro",
    descricao: "Coloque tudo para funcionar e acompanhe para onde o campo vai.",
    nivel: "Avançado",
    aulas: [
      {
        id: "prat-projeto",
        titulo: "Projeto: app Next.js + Supabase + IA",
        descricao:
          "Junte tudo: login Supabase, dados no Postgres, busca semântica com pgvector e respostas via API de LLM.",
        link: "https://supabase.com/docs/guides/ai/quickstarts/hugging-face-inference",
      },
      {
        id: "prat-fine-tuning",
        titulo: "Fine-tuning e modelos locais",
        descricao:
          "Quando ajustar um modelo vs. usar RAG. Rode modelos abertos na sua máquina com Ollama.",
        link: "https://ollama.com/",
      },
      {
        id: "prat-copilot",
        titulo: "IA no fluxo de desenvolvimento",
        descricao:
          "GitHub Copilot, agentes de código e CI com IA. Como o desenvolvimento de software está mudando.",
        link: "https://docs.github.com/copilot",
      },
      {
        id: "prat-radar",
        titulo: "Rotina de atualização contínua",
        descricao:
          "Use o Radar deste app diariamente + newsletters semanais. 15 min/dia mantêm você à frente de 95% das pessoas.",
      },
    ],
  },
];

export const totalAulas = trilha.reduce((soma, m) => soma + m.aulas.length, 0);
