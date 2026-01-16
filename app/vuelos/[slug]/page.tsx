import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { EmailCapture } from "@/components/EmailCapture";
import { Button } from "@/components/Button";
import { SearchBoxFH } from "@/components/SearchBoxFH";
import { getFlightBySlug, flightPages } from "@/data/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return flightPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getFlightBySlug(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/vuelos/${page.slug}` },
  };
}

export default async function FlightPage({ params }: Props) {
  const { slug } = await params;
  const page = getFlightBySlug(slug);
  if (!page) return notFound();

  return (
    <main>
      {/* HERO SEO */}
      <section className="bg-slate-50 border-b">
        <Container>
          <div className="py-10">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              {page.title}
            </h1>
            <p className="mt-3 max-w-3xl text-slate-600">
              {page.description}
            </p>
            <div className="mt-5 flex gap-3">
              <Button href="#buscar">Comparar vuelos</Button>
              <Button href="/" variant="secondary">Volver</Button>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        {/* BUSCADOR PROPIO */}
        <div id="buscar" className="mt-8">
          <SearchBoxFH defaultMode="flights" />
        </div>

        {/* CONTENIDO */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <article className="lg:col-span-2 rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Consejos rápidos</h2>
            <ul className="mt-3 list-disc pl-5 text-slate-700">
              <li>Busca con fechas flexibles para mejores precios.</li>
              <li>Vuelos temprano suelen ser más baratos.</li>
              <li>Evita escalas cortas si viajas con equipaje.</li>
            </ul>
          </article>

          <aside className="lg:col-span-1">
            <EmailCapture source={`flight:${page.slug}`} />
          </aside>
        </div>

        <div className="mt-12 text-xs text-slate-500">
          Divulgación: algunas reservas pueden generar comisión sin costo adicional.
        </div>
      </Container>
    </main>
  );
}
