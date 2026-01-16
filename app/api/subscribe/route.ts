import { NextResponse } from "next/server";
import { z } from "zod";
import fs from "fs";
import path from "path";


export const runtime = "nodejs";

const Schema = z.object({
  email: z.string().email(),
  source: z.string().optional(),
});

type StorageMode = "file" | "console";

function getStorageMode(): StorageMode {
  const mode = (process.env.NEWSLETTER_STORAGE || "console").toLowerCase();
  return mode === "file" ? "file" : "console";
}

function getFilePath() {
  return process.env.NEWSLETTER_FILE_PATH || "./data/newsletter.json";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = Schema.parse(body);

    const record = {
      email: parsed.email.toLowerCase(),
      source: parsed.source || "unknown",
      createdAt: new Date().toISOString(),
    };

    const mode = getStorageMode();

    if (mode === "console") {
      console.log("[newsletter]", record);
    } else {
      const fp = getFilePath();
      const abs = path.isAbsolute(fp) ? fp : path.join(process.cwd(), fp);

      // Ensure directory exists
      fs.mkdirSync(path.dirname(abs), { recursive: true });

      let list: any[] = [];
      if (fs.existsSync(abs)) {
        try {
          list = JSON.parse(fs.readFileSync(abs, "utf-8") || "[]");
          if (!Array.isArray(list)) list = [];
        } catch {
          list = [];
        }
      }

      // Deduplicar por email
      if (!list.some(x => (x?.email || "").toLowerCase() === record.email)) {
        list.push(record);
        fs.writeFileSync(abs, JSON.stringify(list, null, 2), "utf-8");
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || "Invalid request" },
      { status: 400 }
    );
  }
}




export async function GET(req: Request) {
  console.log('Fetching flight data from Travelpayouts API...');
  const { searchParams } = new URL(req.url);

  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const checkin = searchParams.get("checkin");
  const checkout = searchParams.get("checkout");
  const adults = searchParams.get("adults") ?? "1";

  if (!from || !to || !checkin) {
    return NextResponse.json(
      { error: "Parámetros incompletos" },
      { status: 400 }
    );
  }

  /* =========================
     Travelpayouts / Aviasales
     ========================= */

  const token = process.env.TRAVELPAYOUTS_TOKEN;
  const marker = process.env.NEXT_PUBLIC_TP_MARKER;

  const url = new URL(
    "https://api.travelpayouts.com/aviasales/v3/prices_for_dates"
  );

  url.searchParams.set("origin", from);
  url.searchParams.set("destination", to);
  url.searchParams.set("departure_at", checkin);
  if (checkout) url.searchParams.set("return_at", checkout);
  url.searchParams.set("currency", "USD");
  url.searchParams.set("limit", "30");
  url.searchParams.set("sorting", "price");
  url.searchParams.set("direct", "false");

  const res = await fetch(url.toString(), {
    headers: {
      "X-Access-Token": token!,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Error consultando vuelos" },
      { status: 500 }
    );
  }

  const json = await res.json();

  /* =========================
     Normalizar respuesta
     ========================= */

  const data = (json.data ?? []).map((f: any) => ({
    airline: f.airline,
    price: f.price,
    origin: f.origin,
    destination: f.destination,
    departure_at: f.departure_at.split("T")[0],
    return_at: f.return_at?.split("T")[0],
    transfers: f.transfers,
    duration_to: f.duration_to,
  }));

  return NextResponse.json({
    meta: {
      from,
      to,
      checkin,
      checkout,
      adults,
      count: data.length,
    },
    data,
  });
}
