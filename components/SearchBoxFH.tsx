"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftRight } from "lucide-react";

import { Autocomplete } from "./Autocomplete";
import { MapPin, Calendar, Users, Search, Loader2 } from "lucide-react";
import { PassengersDropdown } from "./PassengersDropdown";
import { HotelIcon } from "@/components/icons/HotelIcon";
import { Plane } from "lucide-react";
import { Airplaneicon } from "./icons/AirplaneIcon";
type Location = {
  airportCode?: string;
  city?: string;
};

type Mode = "hotels" | "flights";

type Props = {
  defaultMode?: Mode;
};

export function SearchBoxFH({ defaultMode }: Props) {
  const router = useRouter();

  // 👉 si viene defaultMode úsalo, si no usa "hotels"
  const [mode, setMode] = useState<Mode>(defaultMode ?? "hotels");

  // Hoteles
  const [location, setLocation] = useState<Location | null>(null);

  // Vuelos
  const [from, setFrom] = useState<Location | null>(null);
  const [to, setTo] = useState<Location | null>(null);

  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [adults, setAdults] = useState(2);
  const [loading, setLoading] = useState(false);
  
  const [passengers, setPassengers] = useState({
  adults: 1,
  children: 0,
  infants: 0,
});

  /* 🔁 Restaurar última búsqueda SOLO si NO viene defaultMode */
  useEffect(() => {
    if (defaultMode) return;

    const raw = localStorage.getItem("last_search");
    if (!raw) return;

    try {
      const saved = JSON.parse(raw);
      setMode(saved.mode ?? "hotels");
      setLocation(saved.location ?? null);
      setFrom(saved.from ?? null);
      setTo(saved.to ?? null);
      setCheckin(saved.checkin ?? "");
      setCheckout(saved.checkout ?? "");
      setAdults(saved.adults ?? 2);
    } catch {}
  }, [defaultMode]);

  function swapLocations() {
  setFrom((prevFrom) => {
    setTo(prevFrom);
    return to;
  });
}

  function persist() {
    localStorage.setItem(
      "last_search",
      JSON.stringify({
        mode,
        location,
        from,
        to,
        checkin,
        checkout,
        adults,
      })
    );
  }

  function handleSearch() {
    if (loading) return;

    // Validaciones
    if (mode === "hotels" && !location) return;
    if (mode === "flights" && (!from || !to)) return;

    setLoading(true);
    persist();

    // 👉 enviamos TODO a /buscar
    const params = new URLSearchParams({
      mode,
      adults: String(adults),
      checkin,
      checkout,
    });

    if (mode === "hotels") {
      params.set("location", location!.airportCode || location!.city);
    }

    if (mode === "flights") {
      params.set("from", from!.airportCode || from!.city);
      params.set("to", to!.airportCode || to!.city);
    }

    router.push(`/buscar?${params.toString()}`);

    setTimeout(() => setLoading(false), 300);
  }

  return (
    <div className="w-full max-w-7xl mx-aut">
      {/* Tabs */}
      <div className="mb-4 flex gap-2">
        {(["hotels", "flights"] as Mode[]).map((m) => (
          
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-full px-6 py-2 text-sm font-semibold transition
              ${ 
                 
                mode === m
               
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
          >
            {m === "hotels" ? <HotelIcon 
            className="w-4 h-4 mr-2" /> :
            
            
            <Airplaneicon   className={`w-6 h-6 rotate-40 transition ${
                mode === "flights" ? "animate-plane" : "opacity-80"
              }`} />}
            {m === "hotels" ? "Hoteles" : "Vuelos"}
          </button>
        ))}
      </div>

      {/* Caja principal */}
      <div className="rounded-3xl border bg-white p-5 shadow-xl shadow-blue-100">
        <div className="flex flex-col md:flex-row gap-2">

          {/* HOTELES */}
          {mode === "hotels" && (
            <div className="flex items-center gap-2 flex-1 px-5 py-4 rounded-2xl
              hover:bg-slate-50 focus-within:ring-2 ring-blue-500 transition cursor-text">
              <MapPin size={18} className="text-slate-400" />
              <Autocomplete
                placeholder="Ciudad o aeropuerto"
                value={from}
                onSelect={setLocation}
              />
            </div>
          )}

          {/* VUELOS */}
       {mode === "flights" && (
  <div className="relative flex flex-col md:flex-row gap-2 md:gap-0">

    {/* ORIGEN */}
    <div
      className="
        flex flex-col flex-[2]
        px-6 py-5
        min-h-[80px]
        rounded-2xl
        hover:bg-slate-50
        focus-within:ring-2 ring-blue-500
        transition
      "
    >
      <label className="block text-sm font-medium text-slate-600 mb-1">
        Origen
      </label>

      <div className="flex items-center gap-2">
        <MapPin size={18} className="text-slate-400 shrink-0" />
        <Autocomplete
          placeholder="Ciudad o aeropuerto"
          value={from}
          onSelect={setFrom}
        />
      </div>
    </div>

    {/* BOTÓN SWAP */}
    <div
      className="
        absolute md:static
        left-1/2 top-full md:top-auto
        -translate-x-1/2 md:translate-x-0
        -translate-y-1/2 md:translate-y-0
        z-10
        flex items-center justify-center
        md:mx-2
      "
    >
      <button
        type="button"
        onClick={swapLocations}
        aria-label="Intercambiar origen y destino"
        className="
          rounded-full border bg-white
          p-2 shadow-md
          hover:bg-blue-50 hover:text-blue-600
          transition
        "
      >
        <ArrowLeftRight size={18} />
      </button>
    </div>

    {/* DESTINO */}
    <div
      className="
        flex flex-col flex-[2]
        px-6 py-5
        min-h-[80px]
        rounded-2xl
        hover:bg-slate-50
        focus-within:ring-2 ring-blue-500
        transition
      "
    >
      <label className="block text-sm font-medium text-slate-600 mb-1">
        Destino
      </label>

      <div className="flex items-center gap-2">
        <MapPin size={18} className="text-slate-400 shrink-0" />
        <Autocomplete
          placeholder="Ciudad o aeropuerto"
          value={to}
          onSelect={setTo}
        />
      </div>
    </div>

  </div>
)}



<div
  className="
    flex flex-col sm:flex-row gap-2 sm:gap-3
    px-4 sm:px-5 py-3 sm:py-4
    rounded-2xl hover:bg-slate-50
    focus-within:ring-2 ring-blue-500
    transition
  "
>
  {/* ICONO */}
  <div className="flex items-center gap-2 text-slate-400">
    <Calendar size={18} />
    <span className="text-sm sm:hidden">Fechas</span>
  </div>

  {/* FECHA IDA */}
  <div className="flex-1">
    <label className="block text-xs font-medium text-slate-500 mb-1">
      Ida
    </label>
    <input
      type="date"
      value={checkin}
      onChange={(e) => {
        const value = e.target.value;
        setCheckin(value);
        if (checkout && value > checkout) setCheckout("");
      }}
      className="
        w-full rounded-xl border border-slate-200
        bg-white px-3 py-2 text-sm
        outline-none focus:ring-2 focus:ring-blue-500
      "
    />
  </div>

  {/* FECHA VUELTA */}
  <div className="flex-1">
    <label className="block text-xs font-medium text-slate-500 mb-1">
      Vuelta
    </label>
    <input
      type="date"
      value={checkout}
      min={checkin || undefined}
      onChange={(e) => setCheckout(e.target.value)}
      className="
        w-full rounded-xl border border-slate-200
        bg-white px-3 py-2 text-sm
        outline-none focus:ring-2 focus:ring-blue-500
      "
    />
  </div>
</div>




 {/* PASAJEROS */}
<div
  className="
    flex flex-col sm:flex-row items-start sm:items-center
    gap-2 sm:gap-3
    px-4 sm:px-5 py-3 sm:py-4
    rounded-2xl hover:bg-slate-50
    focus-within:ring-2 ring-blue-500
    transition
  "
>
  <div className="flex items-center gap-2 text-slate-400">
    <Users size={18} />
    <span className="text-sm sm:hidden">Pasajeros</span>
  </div>

  <div className="w-full min-h-[48px] text-base">
    <label className="block text-xs font-medium text-slate-500 mb-1">
        {mode === "flights" && ("Pasajeros vuelo")}
        {mode === "hotels" && ("  Viajeros de hotel")}
    </label>

    <PassengersDropdown
      adults={passengers.adults}
      children={passengers.children}
      infants={passengers.infants}
      onChange={setPassengers}
    />
  </div>
</div>

          {/* CTA */}
          <button
            onClick={handleSearch}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-2xl
             bg-blue-600 px-10 py-4 text-lg font-bold text-white
            shadow-lg hover:bg-blue-700 transition disabled:opacity-60"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
            {loading ? "Buscando…" : "Buscar"}
          </button>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Comparamos precios entre aerolíneas y agencias confiables · Sin cargos ocultos
      </p>
    </div>
  );
}
