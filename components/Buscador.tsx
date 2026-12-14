"use client"; // Necesita estado, efectos y eventos del navegador

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Faro } from "@/lib/faros";

type Estado = "reposo" | "cargando" | "ok" | "error";

export default function Buscador() {
  const [q, setQ] = useState("");
  const [faros, setFaros] = useState<Faro[]>([]);
  const [estado, setEstado] = useState<Estado>("reposo");

  useEffect(() => {
    const term = q.trim();
    if (!term) {
      setFaros([]);
      setEstado("reposo");
      return;
    }
    const ctrl = new AbortController();
    setEstado("cargando");
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/faros?q=${encodeURIComponent(term)}`, { signal: ctrl.signal });
        if (!res.ok) throw new Error(String(res.status));
        const data: { faros: Faro[] } = await res.json();
        setFaros(data.faros);
        setEstado("ok");
      } catch (e) {
        if ((e as Error).name !== "AbortError") setEstado("error");
      }
    }, 250);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  return (
    <div className="buscador">
      <label htmlFor="q">Busca por nombre o provincia</label>
      <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Coruña, Menorca, Chipiona…" />
      <div aria-live="polite" className="resultados">
        {estado === "cargando" && <p className="aviso">Buscando…</p>}
        {estado === "error" && <p className="aviso error">No se pudo consultar la API.</p>}
        {estado === "ok" && faros.length === 0 && <p className="aviso">Sin resultados para «{q}».</p>}
        {estado === "ok" && (
          <ul>
            {faros.map((f) => (
              <li key={f.slug}>
                <Link href={`/faros/${f.slug}`}>{f.nombre}</Link> <span>{f.provincia}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
