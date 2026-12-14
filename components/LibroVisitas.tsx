"use client"; // Formulario con estado y envío por fetch al Route Handler

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";

export default function LibroVisitas({ slug }: { slug: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [refrescando, startTransition] = useTransition();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = new FormData(form);
    setError(null);
    setEnviando(true);
    try {
      const res = await fetch(`/api/faros/${slug}/visitas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: datos.get("nombre"), mensaje: datos.get("mensaje") }),
      });
      if (!res.ok) {
        const body: { error?: string } | null = await res.json().catch(() => null);
        setError(body?.error ?? "No se pudo guardar tu visita.");
        return;
      }
      form.reset();
      // Vuelve a renderizar el Server Component con la lista actualizada
      startTransition(() => router.refresh());
    } catch {
      setError("Sin conexión con el servidor.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <label htmlFor="nombre">Tu nombre</label>
      <input id="nombre" name="nombre" required minLength={2} maxLength={40} />
      <label htmlFor="mensaje">Tu mensaje</label>
      <textarea id="mensaje" name="mensaje" required minLength={3} maxLength={280} rows={3} />
      {error && <p className="aviso error" role="alert">{error}</p>}
      <button type="submit" disabled={enviando || refrescando}>
        {enviando || refrescando ? "Guardando…" : "Firmar el libro"}
      </button>
    </form>
  );
}
