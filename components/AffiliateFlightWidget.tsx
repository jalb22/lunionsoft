import { Badge } from "./Badge";

type Props = {
  title?: string;
  from?: string;
  to?: string;
};

export function AffiliateFlightWidget({
  title = "Vuelos",
  from,
  to,
}: Props) {
  const query = from && to ? `${from}-${to}` : "";
  const src = `https://www.travelpayouts.com/widgets/?route=${encodeURIComponent(
    query
  )}`;

  return (
    <section className="bg-white">
      {/* Header ligero */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-slate-800">{title}</h2>
          <Badge>Comparar</Badge>
        </div>
        <span className="text-xs text-slate-500">
          {from && to ? `${from} → ${to}` : "Cualquier ruta"}
        </span>
      </div>

      {/* Contenedor tipo Skyscanner */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
        <iframe
          key={query}
          src={src}
          className="w-full h-[360px] rounded-lg border-0 bg-white"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Comparador de vuelos"
        />
      </div>

      {/* Microcopy neutro */}
      <p className="mt-2 text-xs text-slate-500">
        Compara aerolíneas y agencias en un solo lugar.
      </p>
    </section>
  );
}
