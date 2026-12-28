"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { totalAulas } from "@/data/trilha";
import { lerProgresso } from "@/lib/progresso";

export function ProgressoResumo() {
  const [feitas, setFeitas] = useState(0);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    const atualizar = () => setFeitas(lerProgresso().length);
    atualizar();
    setCarregado(true);
    window.addEventListener("fenix46:progresso", atualizar);
    return () => window.removeEventListener("fenix46:progresso", atualizar);
  }, []);

  const pct = Math.round((feitas / totalAulas) * 100);

  return (
    <Link
      href="/trilha"
      className="block rounded-xl border border-noite-700 bg-noite-800 p-5 transition-colors hover:border-fenix-600"
    >
      <div className="mb-2 flex items-baseline justify-between">
        <h2 className="font-bold text-stone-100">Sua trilha de aprendizado</h2>
        <span className="text-sm font-bold text-fenix-400">{carregado ? pct : 0}%</span>
      </div>
      <div className="mb-2 h-2 overflow-hidden rounded-full bg-noite-700">
        <div className="h-full rounded-full bg-fenix-500 transition-all" style={{ width: `${carregado ? pct : 0}%` }} />
      </div>
      <p className="text-sm text-stone-400">
        {carregado ? `${feitas} de ${totalAulas} aulas concluídas` : "…"} — continue de onde parou →
      </p>
    </Link>
  );
}
