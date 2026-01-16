import { Container } from "@/components/Container";
import { SearchBoxFH } from "@/components/SearchBoxFH";
import { Badge } from "@/components/Badge";
import { FlightResults } from "@/components/FlightResults";
import { PlaneAnimation } from "@/components/PlaneAnimation";
import { FlightLoader } from "@/components/FlightLoader";

type SearchParams = {
  mode?: "hotels" | "flights";
  location?: string;
  from?: string;
  to?: string;
  checkin?: string;
  checkout?: string;
  adults?: string;
};

/* =========================
   Helpers
   ========================= */

async function getFlights(params: {
  from: string;
  to: string;
  checkin: string;
  checkout?: string;
}) {
  const qs = new URLSearchParams(params);
  console.log('Fetching flight data from Travelpayouts API...' + qs.toString());
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const res = await fetch(
    `${base}/api/Flights/search?${qs.toString()}`,
    { cache: "no-store" }
  );

  if (!res.ok) return null;
  return res.json();
}

/* Mock hoteles (server-side) */
function getMockHotels() {
  return [
    {
      id: 1,
      name: "Hotel cerca del aeropuerto",
      rating: 8.6,
      distance: "≤ 1 km del aeropuerto",
      provider: "Booking.com",
    },
    {
      id: 2,
      name: "Hotel con shuttle incluido",
      rating: 9.1,
      distance: "≤ 800 m del aeropuerto",
      provider: "Agoda",
    },
    {
      id: 3,
      name: "Hotel para escala larga",
      rating: 7.9,
      distance: "≤ 2 km del aeropuerto",
      provider: "Booking.com",
    },
  ];
}

/* Link afiliado hoteles */
function buildHotelLink(params: {
  location: string;
  checkin?: string;
  checkout?: string;
  adults?: number;
}) {
  const aid = process.env.NEXT_PUBLIC_AFFILIATE_BOOKING_AID;

  const qs = new URLSearchParams({
    ss: params.location,
    aid: aid || "",
    no_rooms: "1",
    group_adults: String(params.adults ?? 2),
    lang: "es",
    selected_currency: "USD",
  });

  if (params.checkin) qs.set("checkin", params.checkin);
  if (params.checkout) qs.set("checkout", params.checkout);

  return `https://www.booking.com/searchresults.html?${qs.toString()}`;
}

/* =========================
   Page
   ========================= */

export default async function BuscarPage({
  searchParams,
}: {
  searchParams?: Promise<SearchParams>;
}) {
  const sp = (await searchParams) ?? {};
  const mode = sp.mode ?? "hotels";

  /* ======================
     VUELOS (SERVER FETCH)
     ====================== */

  const flightsRaw =
    mode === "flights" &&
    sp.from &&
    sp.to &&
    sp.checkin
      ? await getFlights({
          from: sp.from,
          to: sp.to,
          checkin: sp.checkin,
          checkout: sp.checkout,
        })
      : null;

  const flights = (flightsRaw?.data ?? []).sort(
    (a: any, b: any) => a.price - b.price
  );

  /* ======================
     HOTELES
     ====================== */

  const hotels = mode === "hotels" ? getMockHotels() : [];

  return (
    <main>
      {/* Buscador */}
      <section className="border-b bg-slate-50">
        <Container>
          <div className="py-6">
            <SearchBoxFH defaultMode={mode} />
          </div>
        </Container>
      </section>

      <Container>
        {/* =======================
            HOTELES (SERVER)
           ======================= */}
        {mode === "hotels" && (
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Hoteles disponibles
              </h2>
              <Badge>{hotels.length} resultados</Badge>
            </div>

            {hotels.map((h) => (
              <div
                key={h.id}
                className="rounded-2xl border bg-white p-5 shadow-sm"
              >
                <div className="flex justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{h.name}</h3>
                    <p className="text-sm text-slate-600">
                      {h.distance} · ⭐ {h.rating}
                    </p>
                    <p className="text-xs text-slate-500">
                      Proveedor: {h.provider}
                    </p>
                  </div>
                  <a
                    href={buildHotelLink({
                      location: sp.location ?? "",
                      checkin: sp.checkin,
                      checkout: sp.checkout,
                      adults: Number(sp.adults ?? 2),
                    })}
                    target="_blank"
                    className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Ver en Booking
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* =======================
            VUELOS (CLIENT)
           ======================= */}
        {mode === "flights" && flights.length > 0 && (
          <div className="mt-8">
            <PlaneAnimation/>

            <FlightResults  
            flights={flights} 
           
            />
          </div>
        )}

        {mode === "flights" && flights.length === 0 && (
          <FlightLoader />
       /*    <p className="mt-8 text-sm text-slate-600">
            No se encontraron vuelos para esta búsqueda.
          </p> */
        )}
      </Container>
    </main>
  );
}
