export type Conexao = {
  id: string;
  titulo: string;
  oQueE: string;
  comoConecta: string;
  exemplo?: string;
  links: { rotulo: string; url: string }[];
};

export const conexoes: Conexao[] = [
  {
    id: "api",
    titulo: "API de LLM — a conexão básica",
    oQueE:
      "Seu app envia um prompt para o modelo via HTTP e recebe a resposta. É a forma mais direta de colocar IA em qualquer sistema.",
    comoConecta:
      "App (Next.js, mobile, backend) → SDK/REST → OpenAI, Anthropic, Google, etc. A chave de API fica no servidor, nunca no navegador.",
    exemplo: `const resposta = await anthropic.messages.create({
  model: "claude-sonnet-4-5",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Explique RAG em 1 frase" }],
});`,
    links: [
      { rotulo: "Vercel AI SDK", url: "https://sdk.vercel.ai/docs" },
      { rotulo: "API Anthropic", url: "https://docs.anthropic.com/en/api" },
      { rotulo: "API OpenAI", url: "https://platform.openai.com/docs" },
    ],
  },
  {
    id: "function-calling",
    titulo: "Function Calling — a IA usa seu código",
    oQueE:
      "Você declara funções (com esquema JSON) e o modelo decide quando chamá-las. Seu app executa e devolve o resultado ao modelo.",
    comoConecta:
      "Modelo → pede 'consultar_pedido(id=42)' → seu backend consulta o banco → devolve dados → modelo responde em linguagem natural.",
    exemplo: `tools: [{
  name: "consultar_pedido",
  description: "Busca um pedido pelo ID",
  input_schema: {
    type: "object",
    properties: { id: { type: "number" } },
    required: ["id"],
  },
}]`,
    links: [
      { rotulo: "Tool use (Anthropic)", url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use" },
      { rotulo: "Function calling (OpenAI)", url: "https://platform.openai.com/docs/guides/function-calling" },
    ],
  },
  {
    id: "mcp",
    titulo: "MCP — o padrão universal de ferramentas",
    oQueE:
      "Model Context Protocol: em vez de escrever cada integração à mão, você conecta um servidor MCP pronto e a IA ganha todas as ferramentas dele.",
    comoConecta:
      "Cliente de IA (Claude, IDEs, agentes) ⇄ servidor MCP (Supabase, GitHub, Postgres...) ⇄ serviço real. Foi assim que este app foi criado: IA + MCP do GitHub + MCP do Supabase.",
    links: [
      { rotulo: "Especificação MCP", url: "https://modelcontextprotocol.io/" },
      { rotulo: "Servidores oficiais", url: "https://github.com/modelcontextprotocol/servers" },
      { rotulo: "Supabase MCP", url: "https://supabase.com/docs/guides/getting-started/mcp" },
    ],
  },
  {
    id: "rag",
    titulo: "RAG + pgvector — a IA lê seus dados",
    oQueE:
      "Documentos viram embeddings guardados no banco. A cada pergunta, os trechos relevantes são recuperados e enviados ao modelo como contexto.",
    comoConecta:
      "Seus docs → embeddings → Supabase (pgvector) → busca por similaridade → prompt enriquecido → resposta fundamentada nos SEUS dados.",
    exemplo: `-- no Supabase, com a extensão vector ativada
select conteudo
from documentos
order by embedding <=> $1  -- vetor da pergunta
limit 5;`,
    links: [
      { rotulo: "Supabase AI & Vector", url: "https://supabase.com/docs/guides/ai" },
      { rotulo: "pgvector", url: "https://github.com/pgvector/pgvector" },
    ],
  },
  {
    id: "agentes",
    titulo: "Agentes — a IA opera sistemas inteiros",
    oQueE:
      "Um agente combina LLM + ferramentas + loop de execução: planeja, age, observa o resultado e continua até concluir a tarefa.",
    comoConecta:
      "Objetivo em linguagem natural → agente decide as ferramentas (API, banco, navegador, terminal) → executa em ciclo → entrega o resultado. Ex.: agentes de código que abrem PRs sozinhos.",
    links: [
      { rotulo: "Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
      { rotulo: "LangGraph", url: "https://langchain-ai.github.io/langgraph/" },
    ],
  },
  {
    id: "devflow",
    titulo: "IA no seu fluxo de desenvolvimento",
    oQueE:
      "Copilot, agentes de código e revisão automática: a IA conectada direto ao repositório e ao CI/CD.",
    comoConecta:
      "GitHub Copilot sugere código no editor → Copilot code review revisa PRs → GitHub Actions roda testes/build → IA analisa falhas. Seu repo fenix46 já nasce com CI.",
    links: [
      { rotulo: "GitHub Copilot", url: "https://docs.github.com/copilot" },
      { rotulo: "GitHub Actions", url: "https://docs.github.com/actions" },
    ],
  },
];
