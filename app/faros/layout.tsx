import Link from "next/link";

export default function FarosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <aside className="lateral">
        <h2>Cómo leer una ficha</h2>
        <p>Cada faro tiene su época, un resumen, su historia y una curiosidad. Al final puedes firmar su libro de visitas.</p>
        <p>Los datos salen de nuestra propia API: <Link href="/api/faros">/api/faros</Link>.</p>
      </aside>
      <div>{children}</div>
    </div>
  );
}
