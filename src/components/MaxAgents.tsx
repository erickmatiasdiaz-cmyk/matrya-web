"use client";

import SectionReveal from "@/components/SectionReveal";

interface AgentSquad {
  name: string;
  codename: string;
  role: string;
  stack: string;
  description: string;
  capabilities: string[];
  metrics: string;
}

const squads: AgentSquad[] = [
  {
    name: "MaxMarket & MaxVox",
    codename: "SQUAD // REVENUE & VOICE",
    role: "Prospección Algorítmica & Agentes de Voz de Baja Latencia",
    stack: "CrewAI · Whisper · ElevenLabs · Twilio / SIP · Webhooks",
    description:
      "Agentes multimodales diseñados para captar, cualificar y agendar prospectos comerciales en tiempo real. MaxVox opera con latencia de voz sub-segundo para mantener conversaciones telefónicas fluidas que califican el presupuesto del lead antes de derivarlo al equipo comercial.",
    capabilities: [
      "Llamadas telefónicas y notas de voz con latencia < 800ms",
      "Calificación estricta de BANT (Budget, Authority, Need, Timeline)",
      "Agendamiento directo en calendarios de directores comerciales",
      "Sincronización instantánea de transcripciones con CRM",
    ],
    metrics: "Conversión de lead a reunión cualificada en < 3 minutos",
  },
  {
    name: "MaxAdmin & MaxFinance",
    codename: "SQUAD // BACKOFFICE & ERP",
    role: "Conciliación Bancaria, Auditoría & Ejecución en ERP",
    stack: "LangGraph · SAP BAPI / Odoo RPC · n8n · OCR Documental",
    description:
      "Automatización de extremo a extremo de las operaciones de BackOffice y finanzas. Concilia extractos bancarios multimoneda, detecta discrepancias en facturación y genera asientos contables en su ERP sin necesidad de supervisión manual repetitiva.",
    capabilities: [
      "Conciliación bancaria automatizada en SAP, Odoo y NetSuite",
      "Cruce algorítmico de facturas recibidas contra órdenes de compra",
      "Detección proactiva de anomalías fiscales y duplicidades",
      "Emisión y envío autónomo de recordatorios de cobro",
    ],
    metrics: "-85% en tiempo de cierre contable mensual",
  },
  {
    name: "MaxLegal & MaxTalent",
    codename: "SQUAD // COMPLIANCE & HR",
    role: "Auditoría Regulatoria & Filtrado Algorítmico de Talento",
    stack: "LangChain · RAG Privado · Schemas JSON · ATS Integration",
    description:
      "Garantía de cumplimiento estricto con normativas GDPR, HIPAA y el EU AI Act sobre sus flujos de datos. En paralelo, MaxTalent realiza un filtrado técnico multidimensional de candidatos para incorporar perfiles de alta demanda sin sesgo.",
    capabilities: [
      "Auditoría continua de cláusulas en contratos y NDAs empresariales",
      "Verificación de soberanía de datos y soberanía de endpoints",
      "Scoring técnico de perfiles contra requerimientos reales del puesto",
      "Entrevistas estructuradas preliminares automatizadas con feedback",
    ],
    metrics: "100% trazabilidad regulatoria y reducción del 70% en screening",
  },
];

export default function MaxAgents() {
  return (
    <section id="agentes" className="bg-[#05080f] px-6 py-32 border-b border-white/5">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              Fuerza de Trabajo Agéntica
            </span>

            <h2 className="mt-8 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Familia &ldquo;Max&rdquo;: Escuadrones especializados orquestados con CrewAI y LangGraph.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-white/60">
              A diferencia de los scripts lineales de RPA, nuestros agentes colaboran entre sí, razonan sobre datos no estructurados y ejecutan transacciones críticas con validación cruzada.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {squads.map((squad, index) => (
            <SectionReveal key={squad.name} delay={index * 150} direction="up">
              <article className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] via-white/[0.02] to-transparent p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-[0_0_50px_rgba(0,240,181,0.12)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold tracking-widest text-emerald-400/80">
                      {squad.codename}
                    </span>
                    <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-mono text-white/40">
                      AUTONOMOUS
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-white">
                    {squad.name}
                  </h3>

                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-emerald-300/80">
                    {squad.role}
                  </p>

                  <div className="mt-4 rounded-lg bg-black/40 border border-white/5 px-3 py-2 text-[11px] font-mono text-white/45">
                    Stack: {squad.stack}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-white/60">
                    {squad.description}
                  </p>

                  {/* Capabilities */}
                  <ul className="mt-6 space-y-2.5 border-t border-white/8 pt-6 text-xs text-white/65">
                    {squad.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5">
                        <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* KPI bottom badge */}
                <div className="mt-8 border-t border-white/8 pt-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>KPI: {squad.metrics}</span>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/[0.03] to-cyan-400/[0.03] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
