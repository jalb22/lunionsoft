import { Container } from "./Container";
import { Button } from "./Button";

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white">
      <Container>
        <div className="py-12 sm:py-16">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Vuelos y hoteles al mejor precio, en español.
          </h1>
          <p className="mt-4 max-w-2xl text-slate-600">
            Compara opciones reales y reserva con proveedores confiables. Hoteles cerca de aeropuertos y
            guías rápidas para escalas largas.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/hoteles/aeropuerto-miami">Ver hoteles populares</Button>
            <Button href="/vuelos/rd-madrid" variant="secondary">Ver vuelos populares</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
