const CHAVE = "fenix46:progresso";

export function lerProgresso(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    const lista = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(lista) ? lista.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function salvarProgresso(aulasConcluidas: string[]) {
  window.localStorage.setItem(CHAVE, JSON.stringify(aulasConcluidas));
  window.dispatchEvent(new Event("fenix46:progresso"));
}
