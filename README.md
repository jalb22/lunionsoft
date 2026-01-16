# Travel Affiliate (Next.js)

Sitio SEO-first para afiliados de **hoteles (core)** + **vuelos (complemento)**.

## Requisitos
- Node.js 18+ (recomendado 20+)
- npm

## Setup
1. `cp .env.example .env.local` y completa tus variables.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Ejecuta:
   ```bash
   npm run dev
   ```
   Abre http://localhost:3000

## Rutas
- `/` Home con tabs Hoteles/Vuelos
- `/hoteles/[slug]` Landing SEO por destino/airport
- `/vuelos/[slug]` Landing SEO por ruta
- `/sitemap.xml` Sitemap dinámico
- `/robots.txt` Robots dinámico
- API:
  - `POST /api/subscribe` Captura email (guardado en archivo o consola)

## Cómo agregar páginas SEO
Edita `data/seo.ts` y agrega items en `hotelPages` o `flightPages`.
