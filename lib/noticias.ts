import Parser from "rss-parser";
import { fontes } from "@/data/fontes";

export type Noticia = {
  titulo: string;
  link: string;
  fonte: string;
  fonteId: string;
  data: string | null;
  resumo: string;
};

export type ResultadoRadar = {
  noticias: Noticia[];
  fontesComErro: string[];
};

const parser = new Parser({
  timeout: 10000,
  headers: { "User-Agent": "fenix46/0.1 (radar pessoal de IA)" },
});

export async function buscarNoticias(limite = 40): Promise<ResultadoRadar> {
  const resultados = await Promise.allSettled(
    fontes.map(async (fonte) => {
      const feed = await parser.parseURL(fonte.url);
      return feed.items.slice(0, 8).map((item): Noticia => {
        const bruto = item.isoDate ?? item.pubDate ?? null;
        const data = bruto && !Number.isNaN(Date.parse(bruto)) ? new Date(bruto).toISOString() : null;
        return {
          titulo: (item.title ?? "Sem título").trim(),
          link: item.link ?? fonte.url,
          fonte: fonte.nome,
          fonteId: fonte.id,
          data,
          resumo: (item.contentSnippet ?? "").replace(/\s+/g, " ").trim().slice(0, 220),
        };
      });
    })
  );

  const noticias: Noticia[] = [];
  const fontesComErro: string[] = [];

  resultados.forEach((resultado, i) => {
    if (resultado.status === "fulfilled") {
      noticias.push(...resultado.value);
    } else {
      fontesComErro.push(fontes[i].nome);
    }
  });

  noticias.sort((a, b) => (b.data ?? "").localeCompare(a.data ?? ""));

  return { noticias: noticias.slice(0, limite), fontesComErro };
}
