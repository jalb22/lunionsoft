"use client";

import { useState, useEffect } from "react";

type Props = {
  prices: number[];
  onChange: (maxPrice: number) => void;
};

export function FlightPriceFilter({ prices, onChange }: Props) {
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  const [value, setValue] = useState(max);

  useEffect(() => {
    onChange(value);
  }, [value, onChange]);

  return (
    <div className="space-y-2">
      <p className="font-medium text-sm">Precio máximo</p>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        step={10}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full"
      />

      <div className="flex justify-between text-xs text-slate-600">
        <span>US${min}</span>
        <span className="font-semibold">US${value}</span>
        <span>US${max}</span>
      </div>
    </div>
  );
}
