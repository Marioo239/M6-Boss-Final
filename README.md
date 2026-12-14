# Atlas de Faros

Catálogo de faros de la costa española con ficha por faro y **libro de visitas** abierto. Proyecto final con **Next.js 16 (App Router)**: Server Components, ruta dinámica `[slug]`, layouts anidados y un Route Handler propio que la propia app consume.

> Producto de práctica. Los datos de los faros son orientativos y las visitas se guardan en memoria (se pierden al reiniciar el servidor).

## Tecnología

- Next.js 16 · React 19.2 · TypeScript (modo `strict`)
- CSS plano con variables (sin librerías de UI)
- Sin base de datos: datos en `lib/faros.ts` y visitas en memoria

## Cómo ejecutarlo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # versión de producción
npm run typecheck
```

## Estructura

```
app/
  layout.tsx                  Layout raíz (cabecera, pie, metadata)
  page.tsx                    Inicio (Server Component)
  not-found.tsx               404 global
  faros/
    layout.tsx                Layout ANIDADO del catálogo (lateral + contenido)
    error.tsx                 Error boundary (Client Component)
    (catalogo)/page.tsx       Listado con filtro ?costa=
    (catalogo)/loading.tsx    Estado de carga solo del listado
    [slug]/page.tsx           RUTA DINÁMICA: ficha + libro de visitas
    [slug]/not-found.tsx      404 propio de la ficha
  api/faros/
    route.ts                  GET listado (q, costa, limit)
    [slug]/route.ts           GET ficha
    [slug]/visitas/route.ts   GET y POST de visitas
components/                   FaroCard, Torre (servidor) · Buscador, LibroVisitas (cliente)
lib/faros.ts                  Datos y funciones de dominio
lib/api.ts                    fetch del servidor a la propia API
```

## Frontera servidor / cliente

Todo es Server Component salvo lo que necesita el navegador:

| Componente | Tipo | Por qué |
|---|---|---|
| Todas las `page.tsx` y layouts | Servidor | Solo leen datos y pintan HTML |
| `FaroCard`, `Torre` | Servidor | Sin estado ni eventos |
| `Buscador` | **Cliente** | Estado, debounce y `fetch` mientras se escribe |
| `LibroVisitas` | **Cliente** | Formulario con estado, envío `POST` y `router.refresh()` |
| `faros/error.tsx` | **Cliente** | Obligatorio para los error boundaries |

## API (Route Handlers)

| Método y ruta | Respuestas |
|---|---|
| `GET /api/faros?q=&costa=&limit=` | `200` · `400` si `costa` o `limit` son inválidos · `500` con `?simular=error` |
| `GET /api/faros/:slug` | `200` · `404` |
| `GET /api/faros/:slug/visitas` | `200` · `404` |
| `POST /api/faros/:slug/visitas` | `201` (con `Location`) · `400` JSON roto · `422` validación · `404` |
| Otros métodos | `405` automático de Next |

## Data fetching y errores

- Las páginas piden los datos **en el servidor** con `fetch` a nuestra API (`lib/api.ts`), con `cache: "no-store"` porque el libro de visitas cambia.
- Si la ficha devuelve `404` → `notFound()` (página propia y código HTTP 404 real). Si devuelve otro error → `throw` y lo recoge `error.tsx`.
- Para ver `error.tsx`: abre `/faros?simular=error`.
- Tras firmar, `router.refresh()` vuelve a renderizar el Server Component sin recargar la página.

## Decisiones y alternativas descartadas

1. **Los Server Components consumen la API por HTTP.** Lo hago así porque el enunciado pide que el Route Handler se consuma desde la app. *Descartado:* llamar a `lib/faros.ts` directamente, que es más rápido y es lo recomendable en producción. Lo mantengo como mejora anotada.
2. **`loading.tsx` dentro de un route group `(catalogo)`.** *Descartado:* ponerlo en `app/faros/`. Probé esa opción y `/faros/loquesea` devolvía **200** en lugar de 404, porque el streaming empieza antes de ejecutar `notFound()`. Con el grupo, la ficha devuelve 404 real.
3. **Visitas en memoria.** *Descartado:* SQLite o una base externa. Añadían configuración sin aportar a lo que se evalúa; la capa `lib/faros.ts` está aislada para cambiarlo después.

## Uso de IA

**Modo elegido:** a mano, con una IA como consultora (Claude, de Anthropic). No he usado un agente de código autónomo.

**Qué hizo la IA:** propuso la idea, escribió el código base, la estructura de rutas y este README.

**Cómo se ha verificado:** `npm run typecheck`, `npm run build` y pruebas con `curl` a todas las rutas y códigos de estado de la tabla de API (200, 201, 400, 404, 405, 422, 500).

**Un error real detectado:** la primera versión ponía `loading.tsx` en `app/faros/` y una ficha inexistente respondía `200`. Lo detecté con `curl -w "%{http_code}"` y lo arreglé con el route group (decisión 2).

**Mi supervisión (completar con mi propia experiencia):**
- Instrucciones que di: _…_
- Qué otra cosa corregí o cambié yo: _…_
- Cómo lo detecté: _…_

## Autoría

Autor: _tu nombre_ · Proyecto y datos de práctica.
