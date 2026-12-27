"use client";

import SectionReveal from "@/components/SectionReveal";

interface ScaleTier {
  name: string;
  investment: string;
  scope: string;
  description: string;
  features: string[];
  featured?: boolean;
}

const tiers: ScaleTier[] = [
  {
    name: "POC (Prueba de Concepto)",
    investment: "$25,000 – $80,000 USD",
    scope: "1 proceso operativo crítico",
    description: "Validación técnica en entorno controlado para demostrar viabilidad y reducción de latencia antes del despliegue masivo.",
    features: [
      "1 flujo crítico (p. ej. Triaje de tickets o cualificación)",
      "Prototipo agéntico funcional en n8n",
      "Métricas de ROI preliminares",
      "Entrega en 4 semanas",
    ],
  },
  {
    name: "MVP de Producción",
    investment: "$80,000 – $200,000 USD",
    scope: "3 a 5 flujos core integrados",
    description: "Despliegue de automatización en producción conectado a sus bases de datos y ERP principal con lógica transaccional.",
    features: [
      "Integración bidireccional con SAP, Odoo o M365",
      "Supervisión Human-in-the-Loop (>95% precisión)",
      "Pipeline IDP documental o agente de ventas",
      "Despliegue en 6 a 8 semanas con SLA",
    ],
    featured: true,
  },
  {
    name: "Sistemas Multiagente",
    investment: "$200,000 – $500,000 USD",
    scope: "Ecosistema autónomo CrewAI / LangGraph",
    description: "Escuadrones de agentes colaborativos que asumen operaciones completas de BackOffice, finanzas y marketing algorítmico.",
    features: [
      "Orquestación avanzada con la familia Max",
      "RAG Privado dedicado con pgvector o Qdrant",
      "Agentes de voz con latencia sub-segundo",
      "Trazabilidad criptográfica y auditoría inmutable",
    ],
  },
  {
    name: "Soluciones Enterprise",
    investment: "$500,000 – $1,000,000+ USD",
    scope: "Transformación IA a nivel holding",
    description: "Reestructuración operativa profunda para holdings y corporaciones que buscan desacoplar sus ingresos del headcount.",
    features: [
      "Arquitectura multi-tenant personalizada",
      "Soberanía total de datos on-premise o nube híbrida",
      "Gobernanza compliance AI Act & HIPAA",
      "Equipo de ingeniería dedicado in-situ",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="inversion" className="bg-[#0b0f17] px-6 py-32 border-b border-white/5">
      <div className="mx-auto max-w-7xl">

        {/* Encabezado */}
        <SectionReveal>
          <div className="mx-auto max-w-3xl text-center">
            {/* Tag de Exclusividad */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </span>
              Política de Exclusividad: Solo aceptamos 1 cliente nuevo al mes
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Modelo de Negocio & Estructura de Inversión de Capital.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-white/60">
              Posicionamos la IA no como un gasto de TI, sino como una <strong className="text-white/80">inversión de capital de alto rendimiento</strong> con un ROI medible tras el despliegue del primer flujo crítico (4 a 8 semanas).
            </p>
          </div>
        </SectionReveal>

        {/* Producto de Entrada (Tripwire) */}
        <SectionReveal delay={150}>
          <div className="mt-16 rounded-3xl border-2 border-emerald-400/35 bg-gradient-to-r from-emerald-500/10 via-[#07111c] to-cyan-500/10 p-8 md:p-12 shadow-[0_0_60px_rgba(0,240,181,0.12)]">
            <div className="grid md:grid-cols-[1.3fr_0.9fr] gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-400/15 border border-emerald-400/30 px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
                  PRODUCTO DE ENTRADA // TRIPWIRE TÉCNICO
                </div>
                <h3 className="mt-4 text-2xl md:text-3xl font-bold text-white">
                  Diagnóstico de IA y Procesos Operativos
                </h3>
                <p className="mt-4 text-sm md:text-base leading-relaxed text-white/70">
                  Auditoría técnica de 360° en su infraestructura actual. Mapeamos sus cuellos de botella de datos, evaluamos la compatibilidad de sus ERPs y le entregamos un <strong className="text-white">Blueprint de Automatización Agéntica</strong> con cálculo de impacto en EBITDA proyectado.
                </p>
                <div className="mt-6 flex flex-wrap gap-4 text-xs font-mono text-emerald-300">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Auditoría 360° de flujos
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Blueprint de arquitectura
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Deducible al 100%
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/50 p-8 text-center backdrop-blur-sm">
                <span className="text-xs font-semibold uppercase tracking-widest text-white/40">
                  Inversión Inicial de Auditoría
                </span>
                <div className="mt-3 text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                  $2,500 <span className="text-sm font-normal text-white/40">USD</span>
                </div>
                <p className="mt-3 text-xs text-emerald-300/90 leading-relaxed">
                  ✦ 100% deducibles del proyecto final si la implementación inicia en los primeros 30 días.
                </p>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setTimeout(() => {
                      const btn = document.querySelector(".hero-button") as HTMLButtonElement;
                      btn?.click();
                    }, 800);
                  }}
                  className="mt-6 block w-full rounded-xl bg-emerald-400 px-6 py-3.5 text-center text-sm font-bold text-black transition-all hover:bg-emerald-300 hover:scale-[1.02]"
                >
                  Solicitar Diagnóstico & Blueprint
                </a>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Escalas de Inversión */}
        <div className="mt-20">
          <SectionReveal delay={250}>
            <div className="text-center mb-12">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-white/40">
                ESCALAS DE IMPLEMENTACIÓN POR COMPLEJIDAD
              </span>
            </div>
          </SectionReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier, index) => (
              <SectionReveal key={tier.name} delay={index * 100} direction="up">
                <article
                  className={`group relative flex h-full flex-col justify-between rounded-2xl border p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${
                    tier.featured
                      ? "border-emerald-400/40 bg-gradient-to-b from-emerald-400/10 via-white/[0.02] to-transparent shadow-[0_0_40px_rgba(0,240,181,0.12)]"
                      : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div>
                    {tier.featured && (
                      <span className="mb-4 inline-block rounded-md bg-emerald-400/20 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                        Flujo Más Elegido
                      </span>
                    )}

                    <h4 className="text-lg font-bold text-white">
                      {tier.name}
                    </h4>

                    <div className="mt-3 text-xl font-extrabold text-emerald-400">
                      {tier.investment}
                    </div>

                    <p className="mt-1 text-xs font-mono text-white/45">
                      Alcance: {tier.scope}
                    </p>

                    <p className="mt-4 text-xs leading-relaxed text-white/60">
                      {tier.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-white/8 pt-6 text-xs text-white/65">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5">
                    <a
                      href="#hero"
                      onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        setTimeout(() => {
                          const btn = document.querySelector(".hero-button") as HTMLButtonElement;
                          btn?.click();
                        }, 800);
                      }}
                      className={`block w-full rounded-xl py-3 text-center text-xs font-bold uppercase tracking-wider transition-all ${
                        tier.featured
                          ? "bg-emerald-400 text-black hover:bg-emerald-300"
                          : "border border-white/10 bg-white/5 text-white/70 hover:border-emerald-400/40 hover:text-white"
                      }`}
                    >
                      Evaluar Escala
                    </a>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>

        {/* Modelos de Retainer */}
        <SectionReveal delay={400}>
          <div className="mt-16 rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center md:text-left md:flex items-center justify-between gap-8">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
                MODELOS DE RETAINER // HIPEROPTIMIZACIÓN CONTINUA
              </span>
              <h4 className="mt-2 text-xl font-bold text-white">
                Suscripciones Técnicas de $2,000 a $15,000 USD / mes
              </h4>
              <p className="mt-2 text-sm text-white/60 max-w-2xl">
                Monitoreo de latencia 24/7, mantenimiento de flujos en n8n, calibración de pesos de modelos agénticos y actualización de bases vectoriales conforme evolucionan sus datos y APIs de terceros.
              </p>
            </div>
            <div className="mt-6 md:mt-0 shrink-0">
              <span className="inline-block rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-xs font-mono text-white/75">
                SLA Garantizado
              </span>
            </div>
          </div>
        </SectionReveal>

      </div>
    </section>
  );
}
