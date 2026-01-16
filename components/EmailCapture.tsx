"use client";

import { useState } from "react";
import { z } from "zod";
import { Button } from "./Button";

const Schema = z.object({
  email: z.string().email(),
  source: z.string().optional(),
});

export function EmailCapture({ source }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle"|"loading"|"ok"|"error">("idle");
  const [message, setMessage] = useState<string>("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = Schema.safeParse({ email, source });
    if (!parsed.success) {
      setStatus("error");
      setMessage("Por favor escribe un email válido.");
      return;
    }

    try {
      setStatus("loading");
      setMessage("");
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Error");
      setStatus("ok");
      setMessage("¡Listo! Te avisaremos con alertas y ofertas reales.");
      setEmail("");
    } catch (err: any) {
      setStatus("error");
      setMessage(err?.message || "No se pudo suscribir. Intenta de nuevo.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Recibe alertas de precios</h3>
          <p className="mt-1 text-sm text-slate-600">
            Te enviamos avisos útiles (sin spam) cuando hay buenas opciones para tu destino.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="tu@email.com"
          className="w-full rounded-xl border px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-300"
          aria-label="Email"
        />
        <Button type="submit" className="sm:w-44">
          {status === "loading" ? "Enviando..." : "Avisarme"}
        </Button>
      </div>

      {message ? (
        <p className={`mt-3 text-sm ${status === "ok" ? "text-emerald-700" : "text-rose-700"}`}>
          {message}
        </p>
      ) : null}

      <p className="mt-3 text-xs text-slate-500">
        Al suscribirte aceptas nuestra política de privacidad. Puedes darte de baja cuando quieras.
      </p>
    </form>
  );
}
