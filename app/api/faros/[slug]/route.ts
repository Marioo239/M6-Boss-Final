import { NextResponse } from "next/server";
import { listarVisitas, obtenerFaro } from "@/lib/faros";

type Ctx = { params: Promise<{ slug: string }> };

// GET /api/faros/:slug  -> ficha + visitas
export async function GET(_request: Request, { params }: Ctx) {
  const { slug } = await params;
  const faro = obtenerFaro(slug);
  if (!faro) {
    return NextResponse.json({ error: "Faro no encontrado" }, { status: 404 });
  }
  return NextResponse.json({ ...faro, visitas: listarVisitas(slug) });
}
