import { NextResponse } from "next/server";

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
