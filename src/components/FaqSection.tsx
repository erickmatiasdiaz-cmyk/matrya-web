import SectionReveal from "@/components/SectionReveal";
import Link from "next/link";

const faqs = [
  {
    category: "Alcance y costos",
    question: "¿Cuánto cuesta una solución digital?",
    answer: "El valor depende del proceso, las funciones necesarias y las herramientas que haya que conectar. Primero conversamos sobre tu caso y después definimos un alcance y una propuesta.",
  },
  {
    category: "Plazos",
    question: "¿Cuánto demora el desarrollo?",
    answer: "El plazo depende del alcance y de la información disponible. Antes de empezar acordamos etapas, entregables y fechas para tu proyecto.",
  },
  {
    category: "Integraciones",
    question: "¿Pueden trabajar con las herramientas que ya uso?",
    answer: "Revisamos las herramientas y sus opciones de integración durante la definición del proyecto. Con esa información confirmamos qué se puede conectar y si hace falta adaptar el alcance.",
  },
  {
    category: "Automatización",
    question: "¿Toda automatización necesita inteligencia artificial?",
    answer: "No. Algunas tareas se resuelven con reglas claras e integraciones. La inteligencia artificial se considera cuando aporta valor al proceso y se puede definir cómo revisar sus resultados.",
  },
  {
    category: "Acompañamiento",
    question: "¿Qué soporte hay después de la entrega?",
    answer: "El acompañamiento y el soporte se definen en la propuesta según las necesidades del proyecto. Así quedan claros los canales, el alcance y las condiciones antes de empezar.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="agency-section faq-premium" aria-labelledby="faq-title">
      <div className="agency-container faq-layout">
        <SectionReveal>
          <div className="faq-intro">
            <span className="agency-eyebrow">07 / Antes de empezar</span>
            <h2 id="faq-title">Preguntas<br /><em>frecuentes.</em></h2>
            <p>Unas respuestas para entender el alcance antes de conversar sobre tu proyecto.</p>
            <Link href="/?interes=automatizacion#contacto" className="agency-link">Conversemos sobre tu caso <span aria-hidden="true">↗</span></Link>
          </div>
        </SectionReveal>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <SectionReveal key={faq.question} delay={index * 55}>
              <details className="faq-item" open={index === 0}>
                <summary><span className="faq-index">0{index + 1}</span><span className="faq-question-wrap"><span className="faq-category">{faq.category}</span><span className="faq-question">{faq.question}</span></span><span className="faq-toggle" aria-hidden="true">+</span></summary>
                <p className="faq-answer">{faq.answer}</p>
              </details>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
