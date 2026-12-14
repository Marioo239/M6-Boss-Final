"use client"; // Los error boundaries deben ser Client Components

export default function ErrorFaros({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="aviso error" role="alert">
      <h2>Se apagó la luz</h2>
      <p>No hemos podido cargar los faros: {error.message}</p>
      <button type="button" onClick={reset}>Reintentar</button>
    </div>
  );
}
