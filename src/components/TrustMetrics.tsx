import SectionReveal from "@/components/SectionReveal";

const metrics = [
  {
    value: "54%",
    label: "Adopción en Líderes Globales",
    description: "Priorizan la IA para reducir costes operativos (Datos Gartner)",
  },
  {
    value: "4-8 sem",
    label: "Tiempo a ROI Medible",
    description: "Retorno tras el despliegue del primer flujo crítico",
  },
  {
    value: "> 95%",
    label: "Precisión Garantizada (HITL)",
    description: "Supervisión Human-in-the-Loop en tareas clave",
  },
  {
    value: "100%",
    label: "Soberanía & RAG Privado",
    description: "Cero entrenamiento en modelos públicos; llaves en su control",
  },
];

const technologies = [
  "n8n (Orquestación Event-Driven)",
  "SAP ERP Integration",
  "Odoo ERP",
  "Microsoft 365 / Azure",
  "CrewAI & LangGraph",
  "RAG Privado (Pinecone / Qdrant)",
  "pgvector / PostgreSQL",
  "Azure OpenAI Dedicated",
  "Modelos Claude 3.5 & GPT-4o",
  "FastAPI / Python Microservices",
];

export default function TrustMetrics() {
  return (
    <section className="relative border-y border-white/5 bg-[#080d18] px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/35">
              Validación de Mercado & Métricas de Ingeniería
            </p>
          </div>
        </SectionReveal>

        {/* Metricas */}
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          {metrics.map((metric, index) => (
            <SectionReveal key={metric.label} delay={index * 100}>
              <div className="text-center">
                <div className="text-3xl font-bold tracking-tight text-emerald-400 md:text-4xl">
                  {metric.value}
                </div>
                <div className="mt-2 text-sm font-medium text-white/70">
                  {metric.label}
                </div>
                <div className="mt-1 text-xs text-white/40">
                  {metric.description}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Linea divisora */}
        <div className="mx-auto my-12 h-px w-3/4 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Stack Tecnologico */}
        <SectionReveal delay={400}>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/35">
              Infraestructura, Frameworks Agénticos y Conexión ERP
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/8 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/60 transition-colors duration-300 hover:border-emerald-400/30 hover:bg-emerald-400/10 hover:text-emerald-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
