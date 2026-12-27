import Link from "next/link";
import { whatsappUrl, whatsappDisplay } from "@/lib/contact";
import ArrowIcon from "./ArrowIcon";

export default function Footer() {
  return (
    <footer className="agency-footer">
      <div className="agency-container">
        <div className="footer-invitation"><span className="agency-eyebrow">El siguiente paso es una conversación.</span><Link href="/#contacto">Hagamos algo<br /><em>que importe.</em><ArrowIcon className="footer-big-arrow" /></Link></div>
        <div className="footer-navigation"><div><p className="footer-wordmark">MATRYA<ArrowIcon /></p><p>Diseño, tecnología y nuevas posibilidades.</p></div><div><span>EXPLORA</span><Link href="/#proyectos">Proyectos</Link><Link href="/#servicios">Servicios</Link><Link href="/#nosotros">Nosotros</Link></div><div><span>HABLEMOS</span><a href={whatsappUrl("Hola, quiero conversar sobre un proyecto con MATRYA.")} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowIcon /></a><p>{whatsappDisplay}</p></div></div>
        <div className="footer-legal"><span>© 2026 MATRYA. Todos los derechos reservados.</span><div><Link href="/privacidad">Privacidad</Link><Link href="/#hero">Volver arriba <ArrowIcon direction="up" /></Link></div></div>
      </div>
    </footer>
  );
}
