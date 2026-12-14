import Link from "next/link";
import Buscador from "@/components/Buscador";
import FaroCard from "@/components/FaroCard";
import Torre from "@/components/Torre";
import { apiGet } from "@/lib/api";
import type { Faro } from "@/lib/faros";

export default async function Home() {
  const res = await apiGet("/api/faros?limit=3");
  if (!res.ok) throw new Error(`La API respondió ${res.status}`);
  const { faros, total }: { faros: Faro[]; total: number } = await res.json();

  return (
    <>
      <section className="hero">
        <div>
          <h1>Los guardianes de la costa española</h1>
          <p>Fichas de faros con su historia, una curiosidad y un libro de visitas abierto para quien pase por allí.</p>
          <Link href="/faros" className="boton">Explorar los {total}+ faros</Link>
        </div>
        <Torre />
      </section>

      <section className="bloque">
        <h2>Encuentra un faro</h2>
        <Buscador />
      </section>

      <section className="bloque">
        <h2>Para empezar</h2>
        <div className="rejilla">
          {faros.map((f) => <FaroCard key={f.slug} faro={f} />)}
        </div>
      </section>
    </>
  );
}
