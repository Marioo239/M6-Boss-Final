import { NextResponse } from "next/server";
import { COSTAS, esCosta, listarFaros } from "@/lib/faros";

// GET /api/faros?q=&costa=&limit=
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  // Ruta de prueba para ver error.tsx en acción
  if (searchParams.get("simular") === "error") {
    return NextResponse.json({ error: "Fallo simulado del servidor" }, { status: 500 });
  }

  const q = searchParams.get("q")?.trim() || undefined;
  const costa = searchParams.get("costa");
  const limitRaw = searchParams.get("limit");

  if (costa && !esCosta(costa)) {
    return NextResponse.json(
      { error: `Parámetro 'costa' inválido. Valores: ${Object.keys(COSTAS).join(", ")}` },
      { status: 400 },
    );
  }
  const limit = limitRaw === null ? undefined : Number(limitRaw);
  if (limit !== undefined && (!Number.isInteger(limit) || limit < 1 || limit > 50)) {
    return NextResponse.json({ error: "Parámetro 'limit' debe ser un entero entre 1 y 50" }, { status: 400 });
  }

  const faros = listarFaros({ q, costa: costa && esCosta(costa) ? costa : undefined, limit });
  return NextResponse.json({ total: faros.length, faros });
}
