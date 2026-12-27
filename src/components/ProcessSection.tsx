import SectionReveal from "@/components/SectionReveal";
import ArrowIcon from "@/components/ArrowIcon";

const steps = [
  ["01", "Entender.", "Escuchamos tu operación, definimos el problema y acordamos qué debe lograr el proyecto.", "Objetivos y alcance"],
  ["02", "Diseñar.", "Damos forma a la solución. Validamos estructura y experiencia antes de desarrollar.", "Diseño y propuesta"],
  ["03", "Construir.", "Desarrollamos e integramos, compartiendo avances para que siempre sepas dónde estamos.", "Desarrollo y pruebas"],
  ["04", "Evolucionar.", "Acompañamos la puesta en marcha y definimos las mejoras que vienen después.", "Entrega y próximos pasos"],
];

export default function ProcessSection() {
  return (
    <section id="metodologia" className="agency-section process-premium" aria-labelledby="process-title">
      <div className="agency-container">
        <SectionReveal><div className="section-heading"><div><span className="agency-eyebrow">05 / Nuestra forma de trabajar</span><h2 id="process-title">Grandes ideas.<br /><em>Un camino claro.</em></h2></div><p>La confianza también se construye en el proceso. Objetivos compartidos, decisiones claras y comunicación directa.</p></div></SectionReveal>
        <ol className="process-line">
          {steps.map(([number, title, text, output], index) => (
            <li key={number} className={`process-step process-step-${index + 1}`}>
              <div className="process-step-top">
                <span className="process-number">{number}</span>
                <span className="process-node" aria-hidden="true" />
              </div>
              <div className="process-step-body">
                <span className="process-kicker">Paso {number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="process-output"><span>{output}</span><ArrowIcon /></span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
