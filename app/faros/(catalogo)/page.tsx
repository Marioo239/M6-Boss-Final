import type { Metadata } from "next";
import Link from "next/link";
import FaroCard from "@/components/FaroCard";
import { apiGet } from "@/lib/api";
import { COSTAS, type Faro } from "@/lib/faros";

export const metadata: Metadata = { title: "Catálogo" };

export default async function Catalogo({ searchParams }: { searchParams: Promise<{ costa?: string; simular?: string }> }) {
  const { costa, simular } = await searchParams;
  const params = new URLSearchParams();
  if (costa) params.set("costa", costa);
  if (simular) params.set("simular", simular);

  const res = await apiGet(`/api/faros?${params}`);
  if (res.status === 400) {
    return <p className="aviso error">Esa costa no existe. Elige una de la lista.</p>;
  }
  if (!res.ok) throw new Error(`La API respondió ${res.status}`); // lo recoge error.tsx
  const { faros }: { faros: Faro[] } = await res.json();

  return (
    <>
      <h1>Catálogo de faros</h1>
      <nav aria-label="Filtrar por costa" className="chips">
        <Link href="/faros" aria-current={!costa ? "page" : undefined}>Todos</Link>
        {Object.entries(COSTAS).map(([id, nombre]) => (
          <Link key={id} href={`/faros?costa=${id}`} aria-current={costa === id ? "page" : undefined}>{nombre}</Link>
        ))}
      </nav>
      <div className="rejilla">
        {faros.map((f) => <FaroCard key={f.slug} faro={f} />)}
      </div>
    </>
  );
}
