import { NextResponse } from "next/server";
import { agregarVisita, listarVisitas, obtenerFaro } from "@/lib/faros";

type Ctx = { params: Promise<{ slug: string }> };

// GET /api/faros/:slug/visitas
export async function GET(_request: Request, { params }: Ctx) {
  const { slug } = await params;
  if (!obtenerFaro(slug)) {
    return NextResponse.json({ error: "Faro no encontrado" }, { status: 404 });
  }
  return NextResponse.json({ visitas: listarVisitas(slug) });
}

// POST /api/faros/:slug/visitas  { nombre, mensaje }
export async function POST(request: Request, { params }: Ctx) {
  const { slug } = await params;
  if (!obtenerFaro(slug)) {
    return NextResponse.json({ error: "Faro no encontrado" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "El cuerpo debe ser JSON válido" }, { status: 400 });
  }

  const { nombre, mensaje } = (body ?? {}) as Record<string, unknown>;
  if (typeof nombre !== "string" || nombre.trim().length < 2 || nombre.trim().length > 40) {
    return NextResponse.json({ error: "El nombre debe tener entre 2 y 40 caracteres" }, { status: 422 });
  }
  if (typeof mensaje !== "string" || mensaje.trim().length < 3 || mensaje.trim().length > 280) {
    return NextResponse.json({ error: "El mensaje debe tener entre 3 y 280 caracteres" }, { status: 422 });
  }

  const visita = agregarVisita(slug, nombre.trim(), mensaje.trim());
  return NextResponse.json(visita, {
    status: 201,
    headers: { Location: `/api/faros/${slug}/visitas` },
  });
}
