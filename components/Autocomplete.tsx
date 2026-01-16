"use client";

import { useEffect, useRef, useState } from "react";
import { LOCATIONS, type Location } from "@/data/locations";

type Props = {
  placeholder?: string;
  value?: Location | null;
  onSelect: (location: Location) => void;
};

export function Autocomplete({
  placeholder = "Ciudad o aeropuerto",
  value,
  onSelect,
}: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  // 🔁 sincronizar valor externo
  useEffect(() => {
    if (value) setQuery(value.label);
  }, [value]);

  const results =
    query.length < 2
      ? []
      : LOCATIONS.filter((loc) =>
          loc.label.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 6);

  // 🧠 cerrar al hacer click fuera
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function select(loc: Location) {
    onSelect(loc);
    setQuery(loc.label);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, results.length - 1));
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    }

    if (e.key === "Enter") {
      e.preventDefault();
      select(results[highlight]);
    }
  }

  return (
    <div ref={ref} className="relative w-full">
      <input
        type="text"
        value={query}
        placeholder={placeholder}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setHighlight(0);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        className="
       w-full
  bg-transparent
  text-[18px]
  font-medium
  leading-tight
  outline-none
  placeholder:text-slate-400
  py-1"
      />

      {open && results.length > 0 && (
        <ul className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          {results.map((loc, i) => (
            <li
              key={loc.label}
              onMouseDown={() => select(loc)}
              className={`cursor-pointer px-4 py-3 text-sm transition
                ${
                  i === highlight
                    ? "bg-blue-50 text-blue-700"
                    : "hover:bg-slate-100"
                }`}
            >
              <div className="font-medium">
                {loc.city}
                {loc.airportCode ? ` (${loc.airportCode})` : ""}
              </div>
              <div className="text-xs text-slate-500">
                {loc.country}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
