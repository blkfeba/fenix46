export type Termo = {
  termo: string;
  definicao: string;
  categoria: "Fundamentos" | "LLMs" | "RAG" | "Agentes" | "Integrações" | "Treinamento";
};

export const glossario: Termo[] = [
  { termo: "AGI", definicao: "Inteligência Artificial Geral: IA hipotética com capacidade de aprender qualquer tarefa intelectual humana. Ainda não existe.", categoria: "Fundamentos" },
  { termo: "Alucinação", definicao: "Quando o modelo gera informação falsa com aparência convincente. Mitigada com RAG, boas instruções e verificação.", categoria: "LLMs" },
  { termo: "Atenção (Attention)", definicao: "Mecanismo do Transformer que decide quais partes da entrada são relevantes para gerar cada token.", categoria: "Fundamentos" },
  { termo: "Agente", definicao: "Sistema de IA que planeja e executa ações em loop usando ferramentas até atingir um objetivo, não apenas responde texto.", categoria: "Agentes" },
  { termo: "API", definicao: "Interface para seu código chamar um modelo de IA (ou qualquer serviço) programaticamente via requisições HTTP.", categoria: "Integrações" },
  { termo: "Chunking", definicao: "Dividir documentos em pedaços antes de gerar embeddings no RAG. Tamanho e sobreposição dos chunks afetam a qualidade da busca.", categoria: "RAG" },
  { termo: "Contexto (janela de)", definicao: "Quantidade máxima de tokens que o modelo processa de uma vez: prompt + histórico + documentos + resposta.", categoria: "LLMs" },
  { termo: "Deep Learning", definicao: "Subcampo de ML baseado em redes neurais com muitas camadas. Base dos modelos modernos.", categoria: "Fundamentos" },
  { termo: "Embedding", definicao: "Representação numérica (vetor) de texto/imagem que captura significado. Textos similares têm vetores próximos.", categoria: "RAG" },
  { termo: "Few-shot", definicao: "Técnica de prompt que inclui exemplos de entrada/saída para o modelo imitar o padrão desejado.", categoria: "LLMs" },
  { termo: "Fine-tuning", definicao: "Treinamento adicional de um modelo pronto com dados específicos para especializá-lo em estilo ou tarefa.", categoria: "Treinamento" },
  { termo: "Function Calling", definicao: "Capacidade do modelo de solicitar a execução de funções do seu app com argumentos estruturados (JSON).", categoria: "Agentes" },
  { termo: "GPU", definicao: "Processador gráfico, hardware essencial para treinar e rodar modelos de IA por seu paralelismo massivo.", categoria: "Fundamentos" },
  { termo: "Guardrails", definicao: "Regras e filtros que limitam o comportamento da IA: bloqueio de conteúdo, validação de saída, limites de ação.", categoria: "Agentes" },
  { termo: "Inferência", definicao: "O ato de rodar um modelo já treinado para gerar uma resposta. É o que você paga ao usar uma API.", categoria: "Fundamentos" },
  { termo: "LLM", definicao: "Large Language Model: modelo de linguagem treinado em volumes massivos de texto, como GPT, Claude, Gemini e Llama.", categoria: "LLMs" },
  { termo: "LoRA", definicao: "Técnica de fine-tuning eficiente que treina poucos parâmetros extras em vez do modelo inteiro. Barata e popular.", categoria: "Treinamento" },
  { termo: "MCP", definicao: "Model Context Protocol: padrão aberto que conecta apps de IA a ferramentas e dados externos (Supabase, GitHub, etc.).", categoria: "Integrações" },
  { termo: "Machine Learning", definicao: "Aprender padrões a partir de dados em vez de programar regras manualmente.", categoria: "Fundamentos" },
  { termo: "Multimodal", definicao: "Modelo que processa mais de um tipo de mídia: texto, imagem, áudio, vídeo.", categoria: "LLMs" },
  { termo: "Open weights", definicao: "Modelo com pesos públicos para download e execução local (Llama, Qwen, DeepSeek). Não é necessariamente open source completo.", categoria: "Treinamento" },
  { termo: "pgvector", definicao: "Extensão do Postgres (disponível no Supabase) para armazenar embeddings e buscar por similaridade vetorial.", categoria: "RAG" },
  { termo: "Prompt", definicao: "A entrada/instrução que você dá ao modelo. Engenharia de prompt é a arte de escrevê-las bem.", categoria: "LLMs" },
  { termo: "Prompt Injection", definicao: "Ataque em que instruções maliciosas escondidas em conteúdos externos desviam o comportamento da IA.", categoria: "Agentes" },
  { termo: "RAG", definicao: "Retrieval-Augmented Generation: buscar documentos relevantes e injetá-los no prompt para o modelo responder com base neles.", categoria: "RAG" },
  { termo: "RLHF", definicao: "Aprendizado por reforço com feedback humano: técnica que alinha modelos às preferências das pessoas.", categoria: "Treinamento" },
  { termo: "Streaming", definicao: "Receber a resposta do modelo token a token, em tempo real, em vez de esperar o texto completo.", categoria: "Integrações" },
  { termo: "System Prompt", definicao: "Instrução de sistema que define papel, regras e tom do modelo antes da conversa do usuário.", categoria: "LLMs" },
  { termo: "Temperatura", definicao: "Parâmetro que controla aleatoriedade da geração: baixa = previsível, alta = criativa.", categoria: "LLMs" },
  { termo: "Token", definicao: "Unidade de texto que o modelo processa (~¾ de uma palavra em inglês). APIs cobram por tokens de entrada e saída.", categoria: "LLMs" },
  { termo: "Transformer", definicao: "Arquitetura de rede neural de 2017 ('Attention is All You Need') que baseia todos os LLMs modernos.", categoria: "Fundamentos" },
  { termo: "Vector Store", definicao: "Banco otimizado para embeddings e busca por similaridade: pgvector, Pinecone, Qdrant, Chroma.", categoria: "RAG" },
  { termo: "Zero-shot", definicao: "Pedir uma tarefa ao modelo sem exemplos, apenas com a instrução.", categoria: "LLMs" },
];
