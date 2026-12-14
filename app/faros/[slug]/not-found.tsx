import Link from "next/link";

export default function FaroNoEncontrado() {
  return (
    <div className="aviso">
      <h1>Ese faro no existe</h1>
      <p>Puede que el enlace esté mal o que el faro aún no esté en el atlas.</p>
      <Link href="/faros" className="boton">Ver el catálogo</Link>
    </div>
  );
}
