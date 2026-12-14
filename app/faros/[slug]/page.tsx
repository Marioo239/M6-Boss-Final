import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import LibroVisitas from "@/components/LibroVisitas";
import { apiGet } from "@/lib/api";
import { COSTAS, type Faro, type Visita } from "@/lib/faros";

type Props = { params: Promise<{ slug: string }> };
type Ficha = Faro & { visitas: Visita[] };

// cache() evita pedir dos veces la misma ficha (metadata + página)
const getFicha = cache(async (slug: string): Promise<Ficha | null> => {
  const res = await apiGet(`/api/faros/${slug}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`La API respondió ${res.status}`);
  return res.json();
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const faro = await getFicha(slug);
  return faro ? { title: faro.nombre, description: faro.resumen } : { title: "Faro no encontrado" };
}

export default async function FichaFaro({ params }: Props) {
  const { slug } = await params;
  const faro = await getFicha(slug);
  if (!faro) notFound();

  return (
    <article>
      <p className="migas"><Link href="/faros">Catálogo</Link> / {faro.nombre}</p>
      <span className="chip">{COSTAS[faro.costa]}</span>
      <h1>{faro.nombre}</h1>
      <p className="meta">{faro.provincia} · {faro.era}</p>
      <p className="lead">{faro.resumen}</p>
      <p>{faro.historia}</p>
      <p className="curiosidad"><strong>Curiosidad:</strong> {faro.curiosidad}</p>

      <section className="bloque-int">
        <h2>Libro de visitas ({faro.visitas.length})</h2>
        <LibroVisitas slug={faro.slug} />
        <ul className="visitas">
          {faro.visitas.map((v) => (
            <li key={v.id}>
              <strong>{v.nombre}</strong>
              <time dateTime={v.fecha}> · {new Date(v.fecha).toLocaleDateString("es-ES")}</time>
              <p>{v.mensaje}</p>
            </li>
          ))}
          {faro.visitas.length === 0 && <li>Nadie ha firmado todavía. Sé el primero.</li>}
        </ul>
      </section>
    </article>
  );
}
