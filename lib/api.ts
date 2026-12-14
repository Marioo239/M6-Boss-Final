import { headers } from "next/headers";

/** URL base del propio servidor, para que los Server Components consuman nuestra API. */
export async function getBaseUrl(): Promise<string> {
  const h = await headers();
  const host = h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

/** fetch al Route Handler propio. Datos siempre frescos (libro de visitas). */
export async function apiGet(path: string): Promise<Response> {
  return fetch(`${await getBaseUrl()}${path}`, { cache: "no-store" });
}
