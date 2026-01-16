"use client";

import { useEffect, useRef, useState } from "react";
import { Users, Plus, Minus } from "lucide-react";

type Props = {
  adults: number;
  children: number;
  infants: number;
  onChange: (v: {
    adults: number;
    children: number;
    infants: number;
  }) => void;
};

export function PassengersDropdown({
  adults,
  children,
  infants,
  onChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () =>
      document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function update(key: "adults" | "children" | "infants", delta: number) {
    const next = {
      adults,
      children,
      infants,
      [key]: Math.max(
        key === "adults" ? 1 : 0,
        Math.min(9, (key === "adults"
          ? adults
          : key === "children"
          ? children
          : infants) + delta)
      ),
    };
    onChange(next);
  }

  const total = adults + children + infants;

  return (
    <div ref={ref} className="relative">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          flex items-center gap-2 w-full
          rounded-xl border border-slate-200
          bg-white px-3 py-2 text-sm
          hover:bg-slate-50
        "
      >
        <Users size={16} className="text-slate-400" />
        <span>{total} pasajero{total > 1 ? "s" : ""}</span>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute z-50 mt-2 w-72
            rounded-2xl border bg-white p-4
            shadow-xl
          "
        >
          <PassengerRow
            label="Adultos"
            sub="12+ años"
            value={adults}
            onMinus={() => update("adults", -1)}
            onPlus={() => update("adults", 1)}
            disableMinus={adults <= 1}
          />

          <PassengerRow
            label="Niños"
            sub="2–11 años"
            value={children}
            onMinus={() => update("children", -1)}
            onPlus={() => update("children", 1)}
          />

          <PassengerRow
            label="Bebés"
            sub="< 2 años"
            value={infants}
            onMinus={() => update("infants", -1)}
            onPlus={() => update("infants", 1)}
          />

          <p className="mt-3 text-xs text-slate-500">
            Los bebés viajan en el regazo
          </p>
        </div>
      )}
    </div>
  );
}

/* ========================= */

function PassengerRow({
  label,
  sub,
  value,
  onMinus,
  onPlus,
  disableMinus,
}: {
  label: string;
  sub: string;
  value: number;
  onMinus: () => void;
  onPlus: () => void;
  disableMinus?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <p className="font-medium text-sm">{label}</p>
        <p className="text-xs text-slate-500">{sub}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onMinus}
          disabled={disableMinus}
          className="rounded-full border p-1 disabled:opacity-40"
        >
          <Minus size={14} />
        </button>

        <span className="w-6 text-center text-sm font-medium">
          {value}
        </span>

        <button
          onClick={onPlus}
          className="rounded-full border p-1"
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}
