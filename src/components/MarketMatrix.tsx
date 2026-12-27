"use client";

import SectionReveal from "@/components/SectionReveal";

interface MatrixRow {
  criteria: string;
  subcriteria: string;
  ourProposal: string;
  ourDetail: string;
  consultants: string;
  freelancers: string;
}

const matrixData: MatrixRow[] = [
  {
    criteria: "Arquitectura",
    subcriteria: "Capacidad de razonamiento y ejecución",
    ourProposal: "Sistemas Agénticos Autónomos (LangChain / CrewAI / LangGraph)",
    ourDetail: "Agentes que colaboran, razonan sobre datos no estructurados y ejecutan transacciones complejas.",
    consultants: "Software monolítico rígido y parametrizaciones legacy que toman trimestres.",
    freelancers: "Herramientas aisladas y scripts simples (Zapier básico) que se quiebran con cambios de API.",
  },
  {
    criteria: "Tiempo al Valor",
    subcriteria: "Velocidad de despliegue hacia impacto en EBITDA",
    ourProposal: "ROI medible en 4 a 8 semanas",
    ourDetail: "Despliegue ágil del primer flujo crítico en producción con monitoreo en tiempo real.",
    consultants: "Meses de discovery, comités burocráticos y hojas de ruta teóricas interminables.",
    freelancers: "Entregas parciales variables, sin métricas financieras ni garantías de escala.",
  },
  {
    criteria: "Orquestación",
    subcriteria: "Topología y sincronización de datos",
    ourProposal: "Event-driven (n8n / Custom APIs / Webhooks)",
    ourDetail: "Sincronización transaccional bidireccional con SAP, Odoo y M365 con manejo de reintentos.",
    consultants: "ETLs pesados por lotes y flujos lineales con alta latencia de sincronización.",
    freelancers: "Integraciones punto a punto sin trazabilidad ni mecanismos de reintento automático.",
  },
  {
    criteria: "Seguridad & Soberanía",
    subcriteria: "Propiedad intelectual y privacidad",
    ourProposal: "RAG Privado & Soberanía Total de Datos",
    ourDetail: "Tenants aislados en Azure/AWS o local. Cero reentrenamiento en modelos públicos y control de llaves.",
    consultants: "Procesos externos lentos y dependencia de proveedores propietarios cerrados.",
    freelancers: "Riesgo crítico de fuga de secretos comerciales en endpoints y APIs públicas.",
  },
];

export default function MarketMatrix() {
  return (
    <section id="matriz" className="bg-[#080d18] px-6 py-32 border-b border-white/5">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
              Diferenciación Técnica
            </span>

            <h2 className="mt-8 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Matriz Comparativa de Mercado.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-white/60">
              Por qué las empresas líderes descartan el software monolítico tradicional y los parches de freelancers a favor de una <strong className="text-white/80">Agencia de Automatización con IA (AAA)</strong>.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={200}>
          <div className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-[#060a13] shadow-[0_0_60px_rgba(0,0,0,0.4)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th className="p-6 text-xs font-bold uppercase tracking-widest text-white/50 w-1/4">
                      Criterio de Evaluación
                    </th>
                    <th className="p-6 text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-400/10 border-x border-emerald-400/20 w-1/3">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        Nuestra Propuesta (AAA)
                      </div>
                    </th>
                    <th className="p-6 text-xs font-bold uppercase tracking-widest text-white/40 w-1/4">
                      Consultoras Tradicionales
                    </th>
                    <th className="p-6 text-xs font-bold uppercase tracking-widest text-white/40 w-1/4">
                      Freelancers / Retales
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {matrixData.map((row) => (
                    <tr key={row.criteria} className="transition hover:bg-white/[0.02]">
                      {/* Criterio */}
                      <td className="p-6 align-top">
                        <span className="font-bold text-white text-base block">{row.criteria}</span>
                        <span className="text-xs text-white/40 mt-1 block">{row.subcriteria}</span>
                      </td>

                      {/* Nuestra propuesta (destacada) */}
                      <td className="p-6 align-top bg-emerald-400/[0.04] border-x border-emerald-400/20">
                        <div className="font-semibold text-emerald-300 flex items-center gap-2">
                          <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                          <span>{row.ourProposal}</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-white/65">
                          {row.ourDetail}
                        </p>
                      </td>

                      {/* Consultoras */}
                      <td className="p-6 align-top text-white/50 text-xs leading-relaxed">
                        {row.consultants}
                      </td>

                      {/* Freelancers */}
                      <td className="p-6 align-top text-white/50 text-xs leading-relaxed">
                        {row.freelancers}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
