import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Atlas de Faros", template: "%s · Atlas de Faros" },
  description: "Catálogo de faros de la costa española con libro de visitas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="cabecera">
          <Link href="/" className="marca">Atlas de Faros</Link>
          <nav aria-label="Principal">
            <Link href="/faros">Catálogo</Link>
            <Link href="/api/faros">API</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="pie">Proyecto de práctica con Next.js 16. Datos orientativos.</footer>
      </body>
    </html>
  );
}
