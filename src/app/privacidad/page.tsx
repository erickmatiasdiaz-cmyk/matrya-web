import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { whatsappDisplay, whatsappUrl } from "@/lib/contact";
import ArrowIcon from "@/components/ArrowIcon";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Cómo MATRYA usa la información de contacto que compartes por WhatsApp y las métricas agregadas de navegación.",
  alternates: { canonical: "/privacidad" },
  openGraph: { title: "Aviso de privacidad | MATRYA", description: "Cómo MATRYA usa la información de contacto que compartes por WhatsApp y las métricas agregadas de navegación.", url: "/privacidad" },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="mx-auto max-w-3xl px-6 pb-20 pt-36 text-slate-700 sm:px-8">
        <Link href="/#contacto" className="text-sm font-semibold text-[#0066FF]"><ArrowIcon direction="left" /> Volver al contacto</Link>
        <div className="mb-6 mt-10 h-1.5 w-12 rounded-full bg-[#FF6B00]" />
        <h1 className="text-4xl font-extrabold tracking-tight text-[#0A1E40]">Aviso de privacidad</h1>
        <p className="mt-4 text-sm text-slate-500">Actualizado el 25 de diciembre de 2026.</p>
        <div className="mt-10 space-y-8 leading-relaxed">
          <section>
            <h2 className="mb-3 text-xl font-bold text-[#0A1E40]">Tu consulta a MATRYA</h2>
            <p>El formulario prepara un mensaje con tu nombre, correo electrónico y descripción del proyecto. Al continuar se abre WhatsApp con esos datos en el enlace. El formulario no los envía a una base de datos de este sitio ni genera un envío de correo.</p>
            <p className="mt-3">WhatsApp recibe el enlace al abrirse. MATRYA recibe la consulta cuando pulsas Enviar en WhatsApp, junto con el número y la información de perfil que compartas en ese servicio.</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-bold text-[#0A1E40]">Para qué usamos tus datos</h2>
            <p>Usamos los datos que compartes para responder tu consulta, entender el proyecto y coordinar una propuesta o seguimiento relacionado. No incluyas contraseñas, datos bancarios ni información clínica de pacientes en el mensaje.</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-bold text-[#0A1E40]">Analítica de navegación</h2>
            <p>Este sitio usa Vercel Web Analytics para conocer de forma agregada las visitas y páginas consultadas, junto con datos técnicos como el sitio de referencia, tipo de dispositivo, navegador, sistema operativo y ubicación aproximada. Según la documentación de Vercel, esta herramienta no usa cookies y el identificador de visitante se renueva cada 24 horas.</p>
            <p className="mt-3">Antes de registrar una visita, el sitio elimina los parámetros y fragmentos de la dirección web. Los datos del formulario no se envían a analítica; solo se agregan al enlace de WhatsApp cuando eliges continuar. Puedes consultar la <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0066FF] underline">información de privacidad de Vercel</a>.</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-bold text-[#0A1E40]">WhatsApp y navegación</h2>
            <p>Al salir de este sitio se aplican también las condiciones y la política de privacidad de WhatsApp. Tu navegador puede conservar el enlace y sus datos en el historial. Puedes revisar y editar el mensaje antes de enviarlo.</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-bold text-[#0A1E40]">Contacto sobre tu información</h2>
            <p>Para consultar por el uso de tus datos, solicitar una corrección o pedir que eliminemos la conversación de nuestros registros, escribe a MATRYA al <Link href={whatsappUrl("Hola MATRYA, tengo una consulta sobre mis datos personales.")} className="font-semibold text-[#0066FF] underline">{whatsappDisplay}</Link>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
