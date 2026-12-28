export type Fonte = {
  id: string;
  nome: string;
  url: string;
  idioma: "pt" | "en";
};

export const fontes: Fonte[] = [
  { id: "openai", nome: "OpenAI", url: "https://openai.com/news/rss.xml", idioma: "en" },
  { id: "google-ai", nome: "Google AI", url: "https://blog.google/technology/ai/rss/", idioma: "en" },
  { id: "hf", nome: "Hugging Face", url: "https://huggingface.co/blog/feed.xml", idioma: "en" },
  { id: "mit-tr", nome: "MIT Tech Review", url: "https://www.technologyreview.com/topic/artificial-intelligence/feed", idioma: "en" },
  { id: "techcrunch", nome: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/", idioma: "en" },
  { id: "verge", nome: "The Verge AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", idioma: "en" },
  { id: "simon", nome: "Simon Willison", url: "https://simonwillison.net/atom/everything/", idioma: "en" },
  { id: "arxiv", nome: "arXiv cs.AI", url: "https://rss.arxiv.org/rss/cs.AI", idioma: "en" },
];
