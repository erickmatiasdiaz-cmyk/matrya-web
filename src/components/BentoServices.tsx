"use client";

import SectionReveal from "@/components/SectionReveal";

export default function BentoServices() {
  return (
    <section id="servicios" className="bg-[#080d18] px-6 py-32 border-b border-white/5">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
              Arquitectura de Servicios Core
            </span>

            <h2 className="mt-8 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Sistemas que ejecutan acciones y modifican el estado de su negocio.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-white/60">
              Nuestra ingeniería trasciende la simple generación de texto; construimos <strong className="text-white/80">arquitecturas agénticas end-to-end</strong> conectadas a sus bases de datos y ERPs para operar con total precisión y soberanía.
            </p>
          </div>
        </SectionReveal>

        {/* Bento Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Tarjeta 1: Desarrollo Web Inteligente (2 columnas) */}
          <div className="md:col-span-2">
            <SectionReveal delay={100} direction="up">
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-8 md:p-10 backdrop-blur-sm transition-all duration-500 hover:border-emerald-400/40 hover:shadow-[0_0_50px_rgba(0,240,181,0.12)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Vector Search & RAG
                    </span>
                    <span className="text-xs font-mono text-white/30">01 / ARCHITECTURE</span>
                  </div>

                  <h3 className="mt-6 text-2xl md:text-3xl font-bold text-white leading-snug">
                    Desarrollo Web Inteligente & Búsqueda Semántica
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-white/60">
                    Implementamos capas de búsqueda semántica avanzada utilizando bases de datos vectoriales (<strong className="text-white/80">Pinecone, Qdrant o pgvector</strong>) para que toda la información dispersa de su empresa sea consultable mediante lenguaje natural, con tiempos de respuesta sub-segundo.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-white/70">
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span>Embeddings vectoriales de alta dimensión</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span>Búsqueda híbrida (léxica + semántica densa)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span>Frontend Next.js con latencia ultrabaja</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span>Indexación continua de bases de conocimiento</span>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-400/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            </SectionReveal>
          </div>

          {/* Tarjeta 2: Orquestación Workflows n8n (1 columna) */}
          <div className="md:col-span-1">
            <SectionReveal delay={200} direction="up">
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-8 backdrop-blur-sm transition-all duration-500 hover:border-emerald-400/40 hover:shadow-[0_0_50px_rgba(0,240,181,0.12)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      Event-Driven
                    </span>
                    <span className="text-xs font-mono text-white/30">02 / CORE</span>
                  </div>

                  <h3 className="mt-6 text-xl md:text-2xl font-bold text-white leading-snug">
                    Orquestación de Workflows en n8n
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-white/60">
                    Diseño de pipelines event-driven que conectan sistemas legacy y ERPs (<strong className="text-white/80">SAP, Odoo, M365</strong>) con endpoints de LLMs mediante APIs robustas y sincronización bidireccional.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 space-y-3 text-xs text-white/70">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    <span>Lógica de reintentos y tolerancia a fallos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    <span>Sincronización transaccional con ERP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    <span>Webhooks y triggers en tiempo real</span>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-400/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            </SectionReveal>
          </div>

          {/* Tarjeta 3: Procesamiento Documental Inteligente (IDP) (1 columna) */}
          <div className="md:col-span-1">
            <SectionReveal delay={300} direction="up">
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-8 backdrop-blur-sm transition-all duration-500 hover:border-emerald-400/40 hover:shadow-[0_0_50px_rgba(0,240,181,0.12)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-purple-400/20 bg-purple-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                      OCR & Parsing
                    </span>
                    <span className="text-xs font-mono text-white/30">03 / PIPELINE</span>
                  </div>

                  <h3 className="mt-6 text-xl md:text-2xl font-bold text-white leading-snug">
                    Procesamiento Documental (IDP)
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-white/60">
                    Extracción automatizada y estructuración de datos desde facturas, pólizas y contratos complejos mediante OCR avanzado y agentes que alimentan directamente su contabilidad.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 space-y-3 text-xs text-white/70">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                    <span>Validación contra esquemas JSON estrictos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                    <span>Cruce de órdenes de compra en ERP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                    <span>Reducción de más del 90% en digitación manual</span>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-400/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            </SectionReveal>
          </div>

          {/* Tarjeta 4: RAG Privado y Soberanía de Datos (2 columnas) */}
          <div className="md:col-span-2">
            <SectionReveal delay={400} direction="up">
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-8 md:p-10 backdrop-blur-sm transition-all duration-500 hover:border-emerald-400/40 hover:shadow-[0_0_50px_rgba(0,240,181,0.12)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Soberanía & Seguridad
                    </span>
                    <span className="text-xs font-mono text-white/30">04 / GOVERNANCE</span>
                  </div>

                  <h3 className="mt-6 text-2xl md:text-3xl font-bold text-white leading-snug">
                    RAG Privado & Aislamiento Criptográfico de Datos
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-white/60">
                    A diferencia de soluciones comerciales genéricas, sus datos se procesan en tenants aislados de <strong className="text-white/80">Azure OpenAI, AWS o servidores on-premise</strong>. Sus datos jamás se utilizan para reentrenar modelos públicos y usted mantiene el control exclusivo de las llaves de cifrado.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-white/70">
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                    <span>Alineación estricta con GDPR, HIPAA y EU AI Act</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                    <span>Bases vectoriales dedicadas (pgvector / Qdrant)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                    <span>Cero filtración hacia infraestructuras compartidas</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                    <span>Modelos fine-tuned exclusivos bajo su propiedad intelectual</span>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-400/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            </SectionReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
