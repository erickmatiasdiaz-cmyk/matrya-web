import SectionReveal from "@/components/SectionReveal";

const pillars = [
  {
    phase: "Fase 01",
    title: "Auditoría y Diagnóstico de Procesos",
    text: "Mapeo exhaustivo de flujos operativos actuales para identificar con exactitud dónde el error humano o la latencia de datos están destruyendo margen EBITDA.",
  },
  {
    phase: "Fase 02",
    title: "Diseño de Arquitectura y Stack",
    text: "Selección de infraestructura dedicada (Azure OpenAI, n8n, Pinecone/pgvector) y definición de contratos de API para integración con ERPs (SAP, Odoo, M365).",
  },
  {
    phase: "Fase 03",
    title: "Desarrollo e Implementación Agéntica",
    text: "Construcción de agentes autónomos y pipelines event-driven con lógica de reintentos, manejo de excepciones y validación estricta de esquemas JSON.",
  },
  {
    phase: "Fase 04",
    title: "Human-in-the-Loop (HITL)",
    text: "Fase de supervisión técnica controlada para validar resultados y ajustar pesos de los modelos, garantizando una precisión superior al 95% antes de la autonomía total.",
  },
  {
    phase: "Fase 05",
    title: "Hiperoptimización (Retainers)",
    text: "Monitoreo continuo de latencia, mantenimiento de flujos en n8n y actualización periódica de bases vectoriales ante cambios en datos o APIs externas.",
  },
];

const signals = [
  "Silos de datos incomunicados entre áreas críticas",
  "Latencia excesiva en respuestas y cotizaciones",
  "Costes prohibitivos de entrada de datos manual",
  "Riesgo de quiebre de RPA ante datos no estructurados",
];

export default function Method() {
  return (
    <section id="metodologia" className="bg-[#0b0f17] px-6 py-32 border-b border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_1.4fr]">
          <SectionReveal direction="right">
            <div className="lg:sticky lg:top-32">
              <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
                Metodología de Ingeniería
              </span>

              <h2 className="mt-8 text-3xl font-semibold leading-tight text-white md:text-5xl">
                &ldquo;No Automatices el Caos&rdquo;.
                <span className="mt-4 block shimmer-text">
                  Cinco fases hacia la autonomía operativa.
                </span>
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/60">
                Automatizar un proceso ineficiente solo acelera el desastre operativo. Nuestra metodología asegura que la tecnología sea un <strong className="text-white/80">multiplicador de orden y EBITDA</strong>, no de desorden sistémico.
              </p>

              <SectionReveal delay={300}>
                <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/40">
                    Fricciones que eliminamos
                  </p>

                  <div className="mt-6 space-y-4">
                    {signals.map((signal) => (
                      <div
                        key={signal}
                        className="flex items-center gap-4 rounded-xl border border-white/8 bg-black/20 px-4 py-4"
                      >
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(0,240,181,0.7)]" />
                        <p className="text-sm text-white/70">{signal}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            </div>
          </SectionReveal>

          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((pillar, index) => (
              <SectionReveal key={pillar.title} delay={index * 100} direction="up">
                <article
                  className="group relative rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-[0_0_40px_rgba(0,240,181,0.12)] focus-within:border-emerald-400/40"
                  tabIndex={0}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold tracking-widest text-emerald-300">
                      {pillar.phase}
                    </span>
                    <span className="h-px w-16 bg-gradient-to-r from-emerald-400/60 to-transparent" />
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold text-white">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-white/60">
                    {pillar.text}
                  </p>

                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/0 to-cyan-400/0 opacity-0 transition-opacity duration-500 group-hover:from-emerald-400/[0.03] group-hover:to-cyan-400/[0.03] group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
