"use client";

import { Plane } from "lucide-react";

export function PlaneAnimation() {
  return (
    <div className="relative h-12 overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 animate-plane">
        <Plane size={28} className="text-blue-600 rotate-45" />
      </div>
    </div>
  );
}
