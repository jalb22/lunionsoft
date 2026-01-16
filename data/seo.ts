export type HotelPage = {
  slug: string;
  title: string;
  description: string;
  city: string;
  country?: string;
  // Parámetros de búsqueda (para prefiltro en widgets)
  airportCode?: string;
  lat?: number;
  lng?: number;
};

export type FlightPage = {
  slug: string;
  title: string;
  description: string;
  from: string;
  to: string;
};

export const hotelPages: HotelPage[] = [
  {
    slug: "aeropuerto-madrid",
    title: "Hoteles cerca del Aeropuerto de Madrid",
    description: "Compara hoteles cerca del Aeropuerto de Madrid (MAD). Ideal para escalas y vuelos temprano.",
    city: "Madrid",
    country: "España",
    airportCode: "MAD",
  },
  {
    slug: "aeropuerto-miami",
    title: "Hoteles cerca del Aeropuerto de Miami",
    description: "Encuentra hoteles cerca del Aeropuerto de Miami (MIA). Opciones para escala larga y overnight.",
    city: "Miami",
    country: "Estados Unidos",
    airportCode: "MIA",
  },
  {
    slug: "escala-larga-paris",
    title: "Hoteles para escala larga en París",
    description: "Guía rápida para dormir y descansar durante una escala larga en París. Compara hoteles y precios.",
    city: "París",
    country: "Francia",
  }
];

export const flightPages: FlightPage[] = [
  {
    slug: "rd-madrid",
    title: "Vuelos desde República Dominicana a Madrid",
    description: "Compara vuelos desde República Dominicana a Madrid. Encuentra opciones y alertas de precios.",
    from: "República Dominicana",
    to: "Madrid",
  },
  {
    slug: "miami-santo-domingo",
    title: "Vuelos de Miami a Santo Domingo",
    description: "Compara vuelos Miami → Santo Domingo. Revisa opciones y precios actualizados.",
    from: "Miami",
    to: "Santo Domingo",
  }
];

export function getHotelBySlug(slug: string) {
  return hotelPages.find(p => p.slug === slug);
}

export function getFlightBySlug(slug: string) {
  return flightPages.find(p => p.slug === slug);
}
