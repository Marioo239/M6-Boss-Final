import Link from "next/link";
import { COSTAS, type Faro } from "@/lib/faros";

// Server Component: solo pinta datos, sin interactividad
export default function FaroCard({ faro }: { faro: Faro }) {
  return (
    <Link href={`/faros/${faro.slug}`} className="card">
      <span className="chip">{COSTAS[faro.costa]}</span>
      <h3>{faro.nombre}</h3>
      <p>{faro.resumen}</p>
      <small>{faro.provincia} · {faro.era}</small>
    </Link>
  );
}
