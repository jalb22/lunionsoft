export type Location = {
  label: string;
  city: string;
  country: string;
  airportCode?: string;
};

export const LOCATIONS: Location[] = [
  {
    label: "Miami (MIA), Estados Unidos",
    city: "Miami",
    country: "Estados Unidos",
    airportCode: "MIA",
  },
  {
    label: "Madrid (MAD), España",
    city: "Madrid",
    country: "España",
    airportCode: "MAD",
  },
  {
    label: "Barcelona (BCN), España",
    city: "Barcelona",
    country: "España",
    airportCode: "BCN",
  },
  {
    label: "Nueva York (JFK), Estados Unidos",
    city: "Nueva York",
    country: "Estados Unidos",
    airportCode: "JFK",
  },
  {
    label: "Santo Domingo (SDQ), República Dominicana",
    city: "Santo Domingo",
    country: "República Dominicana",
    airportCode: "SDQ",
  },
];
