"use client";

import { Plane } from "lucide-react";

export function FlightLoader() {
  return (
    <div className="relative flex flex-col items-center justify-center py-16">
      {/* Nubes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="cloud cloud-1" />
        <span className="cloud cloud-2" />
        <span className="cloud cloud-3" />
      </div>

      {/* Avión */}
      <Plane className="plane-icon" />

      {/* Sombra */}
      <div className="plane-shadow" />

      {/* Texto */}
      <p className="mt-6 text-base font-semibold text-slate-600">
        Buscando las mejores opciones de vuelo…
      </p>
    </div>
  );
}
