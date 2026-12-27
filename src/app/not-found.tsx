import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";

export default function NotFound() {
  return (
    <main id="contenido" tabIndex={-1} className="agency-container flex min-h-screen flex-col items-start justify-center py-16">
      <span className="agency-eyebrow">MATRYA / 404</span>
      <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">Esta página no está aquí.</h1>
      <p className="my-8 max-w-lg text-base leading-relaxed text-slate-600">El enlace puede haber cambiado. Vuelve al inicio para conocer nuestros servicios y proyectos.</p>
      <Link href="/" className="agency-button">Volver al inicio <ArrowIcon /></Link>
    </main>
  );
}
