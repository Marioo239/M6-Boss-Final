export type Costa = "atlantico" | "cantabrico" | "mediterraneo" | "canarias";

export const COSTAS: Record<Costa, string> = {
  atlantico: "Atlántico",
  cantabrico: "Cantábrico",
  mediterraneo: "Mediterráneo",
  canarias: "Canarias",
};

export type Faro = {
  slug: string;
  nombre: string;
  provincia: string;
  costa: Costa;
  era: string;
  resumen: string;
  historia: string;
  curiosidad: string;
};

export type Visita = { id: string; nombre: string; mensaje: string; fecha: string };

export const FAROS: Faro[] = [
  {
    slug: "torre-de-hercules",
    nombre: "Torre de Hércules",
    provincia: "A Coruña",
    costa: "atlantico",
    era: "Siglo I",
    resumen: "El faro romano en funcionamiento más antiguo del mundo.",
    historia: "Levantada por los romanos como señal para la navegación hacia el norte de Europa, fue reformada a finales del siglo XVIII y sigue iluminando la entrada a la bahía de A Coruña.",
    curiosidad: "Es Patrimonio de la Humanidad de la UNESCO desde 2009.",
  },
  {
    slug: "faro-de-chipiona",
    nombre: "Faro de Chipiona",
    provincia: "Cádiz",
    costa: "atlantico",
    era: "1867",
    resumen: "La torre de luz más alta de España, a la entrada del Guadalquivir.",
    historia: "Se encendió en 1867 para guiar a los barcos hacia la desembocadura del Guadalquivir, una zona de bancos de arena peligrosos.",
    curiosidad: "Con unos 62 metros, es el faro más alto de España.",
  },
  {
    slug: "faro-de-finisterre",
    nombre: "Faro de Finisterre",
    provincia: "A Coruña",
    costa: "atlantico",
    era: "1853",
    resumen: "El fin de la tierra conocida, en plena Costa da Morte.",
    historia: "Se construyó en el cabo Touriñán de la Costa da Morte, un tramo famoso por sus naufragios, y hoy es meta simbólica del Camino para muchos peregrinos.",
    curiosidad: "Aquí la gente quema ropa o deja las botas tras llegar caminando.",
  },
  {
    slug: "faro-de-cabo-vilan",
    nombre: "Faro de Cabo Vilán",
    provincia: "A Coruña",
    costa: "atlantico",
    era: "1896",
    resumen: "Pionero de la luz eléctrica en los faros españoles.",
    historia: "Fue el primer faro de España alimentado con electricidad, una novedad tecnológica en la Costa da Morte de finales del siglo XIX.",
    curiosidad: "Junto a él se levantó una central para generar su propia energía.",
  },
  {
    slug: "faro-de-cabo-mayor",
    nombre: "Faro de Cabo Mayor",
    provincia: "Cantabria",
    costa: "cantabrico",
    era: "1839",
    resumen: "Vigía de la bahía de Santander sobre los acantilados.",
    historia: "Su primera luz se encendió en 1839 sobre el cabo que cierra por el este la bahía de Santander. Con los años acabó albergando un centro de arte.",
    curiosidad: "Sus antiguas dependencias hoy acogen exposiciones.",
  },
  {
    slug: "faro-de-cabo-de-gata",
    nombre: "Faro de Cabo de Gata",
    provincia: "Almería",
    costa: "mediterraneo",
    era: "1863",
    resumen: "Sobre el paisaje volcánico del parque natural más árido de Europa.",
    historia: "Se encendió en 1863 en el extremo del cabo, entre salinas y roca volcánica, para señalar un tramo con pocos puntos de refugio.",
    curiosidad: "Muy cerca están las salinas, que atraen flamencos en invierno.",
  },
  {
    slug: "faro-de-cabo-de-palos",
    nombre: "Faro de Cabo de Palos",
    provincia: "Murcia",
    costa: "mediterraneo",
    era: "1865",
    resumen: "Guardián de uno de los mejores puntos de buceo del Mediterráneo.",
    historia: "Inaugurado en 1865, avisa de los bajos y las islas Hormigas, un área hoy protegida como reserva marina.",
    curiosidad: "Está junto a una de las reservas marinas más conocidas de España.",
  },
  {
    slug: "faro-de-favaritx",
    nombre: "Faro de Favàritx",
    provincia: "Illes Balears",
    costa: "mediterraneo",
    era: "1922",
    resumen: "Torre a rayas negras y blancas en un paisaje de pizarra, en Menorca.",
    historia: "Entró en servicio en 1922 en la costa norte de Menorca, azotada por la tramontana, y su silueta rayada lo hace reconocible desde lejos.",
    curiosidad: "El entorno de pizarra oscura recuerda a un paisaje lunar.",
  },
  {
    slug: "faro-de-orchilla",
    nombre: "Faro de Orchilla",
    provincia: "Santa Cruz de Tenerife",
    costa: "canarias",
    era: "1892",
    resumen: "El extremo occidental de Europa, en El Hierro.",
    historia: "Se levantó a finales del siglo XIX en el punto más occidental de El Hierro, una zona que durante siglos se usó como referencia para el meridiano cero.",
    curiosidad: "Antes de Greenwich, el meridiano de referencia pasaba por esta isla.",
  },
];

// ---------- "Base de datos" en memoria (se reinicia al reiniciar el servidor) ----------
const g = globalThis as unknown as { __visitas?: Map<string, Visita[]> };
const visitas = (g.__visitas ??= new Map<string, Visita[]>([
  ["torre-de-hercules", [{ id: "seed-1", nombre: "Marta", mensaje: "Al atardecer se ve toda la bahía. Imprescindible.", fecha: "2026-09-12T18:30:00.000Z" }]],
]));

export function esCosta(valor: string): valor is Costa {
  return valor in COSTAS;
}

export function listarFaros(opts: { q?: string; costa?: Costa; limit?: number } = {}): Faro[] {
  const q = opts.q?.toLowerCase();
  const res = FAROS.filter(
    (f) =>
      (!opts.costa || f.costa === opts.costa) &&
      (!q || `${f.nombre} ${f.provincia} ${f.resumen}`.toLowerCase().includes(q)),
  );
  return opts.limit ? res.slice(0, opts.limit) : res;
}

export function obtenerFaro(slug: string): Faro | undefined {
  return FAROS.find((f) => f.slug === slug);
}

export function listarVisitas(slug: string): Visita[] {
  return [...(visitas.get(slug) ?? [])].reverse();
}

export function agregarVisita(slug: string, nombre: string, mensaje: string): Visita {
  const visita: Visita = { id: crypto.randomUUID(), nombre, mensaje, fecha: new Date().toISOString() };
  visitas.set(slug, [...(visitas.get(slug) ?? []), visita]);
  return visita;
}
