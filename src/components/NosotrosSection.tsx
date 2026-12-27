import Image from "next/image";
import SectionReveal from "@/components/SectionReveal";
import ArrowIcon from "@/components/ArrowIcon";

export default function NosotrosSection() {
  return (
    <section id="nosotros" className="agency-section about-premium" aria-labelledby="about-title">
      <div className="agency-container">
        <div className="about-layout">
          <SectionReveal>
            <div className="about-statement">
              <span className="agency-eyebrow">06 / Somos MATRYA</span>
              <h2 id="about-title">Criterio para imaginar.<br /><em>Capacidad para hacerlo.</em></h2>
              <p>Somos un estudio digital independiente que une diseño, desarrollo y automatización con una mirada práctica: la de tu negocio.</p>
              <a className="agency-link" href="#contacto">Conozcámonos <ArrowIcon /></a>
              <div className="about-signal"><span aria-hidden="true" /> Ideas con dirección. Tecnología con propósito.</div>
            </div>
          </SectionReveal>

          <SectionReveal delay={120}>
            <div className="about-story-card">
              <div className="about-card-meta"><span>EST. 2026</span><span>MATRYA / 04</span></div>
              <div className="about-card-mark">
                <span className="about-card-orbit about-card-orbit-one" aria-hidden="true" />
                <span className="about-card-orbit about-card-orbit-two" aria-hidden="true" />
                <Image src="/matrya-logo-horizontal.png" alt="MATRYA" width={560} height={101} className="about-logo" />
                <span>DISEÑO · DESARROLLO · AUTOMATIZACIÓN</span>
              </div>
              <div className="about-card-story">
                <span className="agency-eyebrow">Una nueva agencia. Una convicción clara.</span>
                <p>MATRYA nace de construir soluciones para necesidades concretas: la operación de un comercio, el descubrimiento de un destino o la coordinación de una clínica.</p>
                <p>Entender primero. Diseñar con intención. Construir tecnología útil.</p>
              </div>
            </div>
          </SectionReveal>
        </div>

        <div className="about-bottom">
          <div className="about-bottom-statement">
            <span className="agency-eyebrow">Lo que nos mueve</span>
            <p>Hacemos que una idea se vuelva fácil de entender, usar y hacer crecer.</p>
          </div>
          <div className="about-principles" role="group" aria-label="Principios de MATRYA">
            <div><strong>01</strong><span>Diseño con intención</span></div>
            <div><strong>02</strong><span>Trato directo</span></div>
            <div><strong>03</strong><span>Tecnología a medida</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
