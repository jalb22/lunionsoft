import Link from "next/link";
import { hotelPages, flightPages } from "@/data/seo";

export function SeoLinks() {
  return (
    <nav
      aria-label="Enlaces SEO"
      className="mt-12 grid gap-6 md:grid-cols-2"
    >
      {/* Hoteles */}
      <section className="rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-900">
          Destinos de hoteles
        </h2>

        <ul className="mt-3 space-y-2 text-sm">
          {hotelPages.slice(0, 12).map((p) => (
            <li key={p.slug}>
              <Link
                href={`/hoteles/${p.slug}`}
                className="text-slate-700 hover:text-slate-900 hover:underline transition"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>

        {hotelPages.length > 12 && (
          <p className="mt-3 text-xs text-slate-500">
            Más destinos disponibles en nuestras guías de hoteles.
          </p>
        )}
      </section>

      {/* Vuelos */}
      <section className="rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-900">
          Rutas de vuelos
        </h2>

        <ul className="mt-3 space-y-2 text-sm">
          {flightPages.slice(0, 12).map((p) => (
            <li key={p.slug}>
              <Link
                href={`/vuelos/${p.slug}`}
                className="text-slate-700 hover:text-slate-900 hover:underline transition"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>

        {flightPages.length > 12 && (
          <p className="mt-3 text-xs text-slate-500">
            Explora más rutas populares en nuestra sección de vuelos.
          </p>
        )}
      </section>
    </nav>
  );
}
