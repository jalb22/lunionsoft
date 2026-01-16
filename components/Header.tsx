import Link from "next/link";
import Image from "next/image";
import { Container } from "./Container";
import { Button } from "./Button";

export function Header() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "FlyNowGo";
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <Container>
        <div className="flex h-28 items-center justify-between">
       {/*    <Link href="/" className="font-bold tracking-tight text-slate-900">
            {siteName}
          </Link> */}
               {/* LOGO */}
          <Link href="/" className="flex items-center">
            <Image
              src="/LogoFlynowgo.png"
              alt="FlyNowGo"
              width={720}
              height={220}
              priority
              className="h-24 md:h-28 lg:h-32 w-auto
               animate-[logo-fly_0.9s_ease-out]
              "
            />
          </Link>


          <nav className="flex items-center gap-2">
            <Button href="/hoteles/aeropuerto-madrid" variant="secondary">Ayuda</Button>
            <Button href="/vuelos/rd-madrid" variant="secondary">Iniciar Sesión</Button>
          </nav>
        </div>
      </Container>
    </header>
  );
}
