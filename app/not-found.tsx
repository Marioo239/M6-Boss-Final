import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bloque centro">
      <h1>Esta costa no está en el mapa</h1>
      <p>La página que buscas no existe.</p>
      <Link href="/" className="boton">Volver al inicio</Link>
    </section>
  );
}
