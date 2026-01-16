"use client";

import { useMemo, useState } from "react";
import { FlightPriceFilter } from "./FlightPriceFilter";

type Props = {
  flights: any[];
};

/* =========================
   Affiliate Link (Aviasales)
   ========================= */

function buildFlightLink(ticket: any) {
  const marker = process.env.NEXT_PUBLIC_TP_MARKER || "";
  const date = ticket.departure_at.replaceAll("-", ""); // YYYYMMDD

  return `https://www.aviasales.com/search/${ticket.origin}${ticket.destination}${date}1?marker=${marker}`;
}

/* =========================
   Component
   ========================= */

export function FlightResults({ flights }: Props) {
  const prices = useMemo(
    () => flights.map((f) => f.price),
    [flights]
  );

  const maxInitial = prices.length ? Math.max(...prices) : 0;
  const [maxPrice, setMaxPrice] = useState(maxInitial);

  const filtered = useMemo(
    () => flights.filter((f) => f.price <= maxPrice),
    [flights, maxPrice]
  );

  return (
    <>
      {/* FILTRO DE PRECIO */}
      <div className="rounded-2xl border bg-white p-4 shadow-sm">
        <FlightPriceFilter
          prices={prices}
          onChange={setMaxPrice}
        />
      </div>

      {/* RESULTADOS */}
      <div className="mt-4 space-y-4">
        {filtered.map((f) => (
          <div
            key={`${f.airline}-${f.departure_at}-${f.price}`}
            className="rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{f.airline}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  {f.transfers === 0
                    ? "Directo"
                    : `${f.transfers} escala(s)`} ·{" "}
                  {Math.round(f.duration_to / 60)}h
                </p>
              </div>

              <div className="text-right">
                <p className="text-xl font-bold">US${f.price}</p>
                <a
                  href={buildFlightLink(f)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block rounded-xl
                    bg-blue-600 px-4 py-2 text-sm font-semibold text-white
                    hover:bg-blue-700 transition"
                >
                  Ver vuelo
                </a>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="text-sm text-slate-600">
            No hay vuelos dentro de este rango de precio.
          </p>
        )}
      </div>
    </>
  );
}
