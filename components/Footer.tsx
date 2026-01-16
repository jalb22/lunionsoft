import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "FlyNowGo";

  return (
    <footer className="mt-16 border-t bg-white">
      <Container as="nav" className="py-10 text-sm text-slate-600">
        {/* Aviso afiliación */}
        <div className="max-w-3xl">
          <p className="font-semibold text-slate-800">
            Aviso de afiliación
          </p>
          <p className="mt-2">
            Algunas reservas pueden generar una comisión para {siteName} sin costo
            adicional para ti. Las reservas, pagos y cambios se gestionan
            directamente con el proveedor afiliado.
          </p>
        </div>

        {/* Enlaces legales */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs">
          <span>© {year} {siteName}</span>

          <Link
            href="/privacidad"
            className="hover:text-slate-900 transition"
          >
            Política de privacidad
          </Link>

          <Link
            href="/terminos"
            className="hover:text-slate-900 transition"
          >
            Términos y condiciones
          </Link>
        </div>
      </Container>
    </footer>
  );
}
