import "./globals.css";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Script from "next/script";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "FlyNowGo";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tudominio.com";
const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Vuelos y Hoteles en Español`,
    template: `%s | ${siteName}`,
  },
  description:
    "Compara vuelos y hoteles (especialmente cerca de aeropuertos) y reserva con proveedores confiables.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteName} | Vuelos y Hoteles`,
    description:
      "Encuentra vuelos y hoteles con intención alta: aeropuertos, escalas largas y destinos populares.",
    url: siteUrl,
    siteName,
    locale: "es_ES",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.className}>
      <head>
        
    <script
      data-noptimize="1"
      data-cfasync="false"
     data-wpfc-render="false"
      dangerouslySetInnerHTML={{
      __html: `
        (function () {
          var script = document.createElement("script");
          script.async = 1;
          script.src = 'https://tpembars.com/NDg5NDg2.js?t=489486';
          document.head.appendChild(script);
        })();
      `,
          }}
      />



        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  anonymize_ip: true,
                });
              `}
            </Script>
          </>
        )}
      </head>

      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
