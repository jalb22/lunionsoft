import { Badge } from "./Badge";

type Props = {
  title?: string;
  city?: string;
  airportCode?: string;
};

export function AffiliateHotelWidget({
  title = "Hoteles",
  city,
  airportCode,
}: Props) {
  const aid =
    process.env.NEXT_PUBLIC_AFFILIATE_BOOKING_AID || "TU_AID_BOOKING";

  const search = airportCode || city || "";
  const src = `https://www.booking.com/searchbox.html?aid=${encodeURIComponent(
    aid
  )}&ss=${encodeURIComponent(search)}`;

  return (
    <section className="bg-white">
      {/* Header ligero */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-slate-800">{title}</h2>
          <Badge>Comparar</Badge>
        </div>
        <span className="text-xs text-slate-500">
          {airportCode
            ? `Aeropuerto ${airportCode}`
            : city || "Todos los destinos"}
        </span>
      </div>

      {/* Contenedor tipo Skyscanner */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
        <iframe
          key={search}
          src={src}
          className="w-full h-[420px] rounded-lg border-0 bg-white"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Comparador de hoteles"
        />
      </div>

      {/* Microcopy neutro */}
      <p className="mt-2 text-xs text-slate-500">
        Compara precios de distintos proveedores. Resultados en tiempo real.
      </p>
    </section>
  );
}
