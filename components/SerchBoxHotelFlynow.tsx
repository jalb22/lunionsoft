"use client";

import { useState } from "react";
import { Autocomplete } from "./Autocomplete";
import { MapPin, Calendar, Users, Search } from "lucide-react";
import type { Location } from "@/data/locations";

export function SearchBoxSkyscanner() {
  const [location, setLocation] = useState<Location | null>(null);
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [adults, setAdults] = useState(2);

  function handleSearch() {
    if (!location) return;

    const params = new URLSearchParams({
      ss: location.airportCode || location.city,
      checkin,
      checkout,
      group_adults: String(adults),
      no_rooms: "1",
      aid: process.env.NEXT_PUBLIC_AFFILIATE_BOOKING_AID!,
    });

    const url = `https://www.booking.com/searchresults.html?${params.toString()}`;

    window.open(url, "_blank");
  }

  return (
    <div className="w-full max-w-5xl mx-auto bg-white border rounded-xl p-3 shadow-sm">
      <div className="flex flex-col md:flex-row gap-2">
        <div className="flex items-center gap-2 flex-1 px-3">
          <MapPin size={18} className="text-slate-400" />
          <Autocomplete onSelect={setLocation} />
        </div>

        <div className="flex items-center gap-2 px-3 border-t md:border-t-0 md:border-l">
          <Calendar size={18} className="text-slate-400" />
          <input type="date" value={checkin} onChange={e => setCheckin(e.target.value)} />
          <span>—</span>
          <input type="date" value={checkout} onChange={e => setCheckout(e.target.value)} />
        </div>

        <div className="flex items-center gap-2 px-3 border-t md:border-t-0 md:border-l">
          <Users size={18} className="text-slate-400" />
          <select value={adults} onChange={e => setAdults(Number(e.target.value))}>
            {[1,2,3,4,5,6].map(n => (
              <option key={n} value={n}>{n} adultos</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          <Search size={18} />
        </button>
      </div>
    </div>
  );
}
