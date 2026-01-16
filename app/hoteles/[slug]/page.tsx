import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { EmailCapture } from "@/components/EmailCapture";
import { getHotelBySlug, hotelPages } from "@/data/seo";
import { Button } from "@/components/Button";

import { SearchBoxFH } from "@/components/SearchBoxFH";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return hotelPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);

  if (!hotel) return {};

  return {
    title: hotel.title,
    description: hotel.description,
    alternates: { canonical: `/hoteles/${hotel.slug}` },
  };
}

export default async function HotelPage({ params }: Props) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);

  if (!hotel) return notFound();

  const cityLine = hotel.country
    ? `${hotel.city}, ${hotel.country}`
    : hotel.city;

  return (
    <main>
      {/* HERO SEO */}
      <section className="bg-slate-50 border-b">
        <Container>
          <div className="py-10">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              {hotel.title}
            </h1>

            <p className="mt-3 max-w-3xl text-slate-600">
              {hotel.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="#buscar">Comparar hoteles</Button>
              <Button href="/" variant="secondary">
                Volver al inicio
              </Button>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              Ubicación: {cityLine}
              {hotel.airportCode ? ` · Aeropuerto ${hotel.airportCode}` : ""}
            </p>
          </div>
        </Container>
      </section>

      <Container>
        {/* BUSCADOR SKYSCANNER STYLE */}
        <div id="buscar" className="mt-8">
          <SearchBoxFH defaultMode="hotels" />
        </div>

        {/* CONTENIDO */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <article className="lg:col-span-2 rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Guía rápida</h2>

            <p className="mt-3 text-slate-700">
              Hospedarte cerca de {hotel.city} es ideal para{" "}
              <strong>vuelos temprano</strong>,{" "}
              <strong>escalas largas</strong> o llegadas nocturnas.
            </p>

            <h3 className="mt-6 font-semibold">Consejos para elegir</h3>
            <ul className="mt-2 list-disc pl-5 text-slate-700">
              <li>Busca hoteles con cancelación flexible.</li>
              <li>Valora shuttle gratuito o taxi directo.</li>
              <li>Prioriza check-in 24h.</li>
            </ul>

            <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
              <strong>Nota:</strong> Los precios cambian en tiempo real.
              Usa el buscador para ver disponibilidad actualizada.
            </div>
          </article>

          <aside className="lg:col-span-1">
            <EmailCapture source={`hotel:${hotel.slug}`} />
          </aside>
        </div>

        {/* LINKS INTERNOS */}
        <div className="mt-10">
          <h3 className="text-sm font-semibold text-slate-900">
            Más páginas
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {hotelPages
              .filter((p) => p.slug !== hotel.slug)
              .map((p) => (
                <Button
                  key={p.slug}
                  href={`/hoteles/${p.slug}`}
                  variant="secondary"
                  className="text-xs"
                >
                  {p.city}
                </Button>
              ))}
          </div>
        </div>

        {/* DISCLOSURE */}
        <div className="mt-12 text-xs text-slate-500">
          Divulgación: algunas reservas pueden generar comisión
          sin costo adicional para ti.
        </div>
      </Container>
    </main>
  );
}
