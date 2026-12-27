"use client";

import SectionReveal from "@/components/SectionReveal";

const securityFeatures = [
  {
    title: "Arquitectura RAG Aislada",
    description:
      "Despliegue exclusivo en instancias dedicadas (Azure OpenAI, AWS Bedrock o servidores locales). Sus datos jamás se mezclan ni se utilizan para entrenar modelos públicos.",
    badge: "Zero-Data Retention",
  },
  {
    title: "Cumplimiento Normativo Global",
    description:
      "Alineación arquitectónica estricta con los marcos regulatorios más exigentes: GDPR (Europa), HIPAA (Salud) y el reciente AI Act de la Unión Europea.",
    badge: "GDPR · HIPAA · EU AI Act",
  },
  {
    title: "Soberanía Criptográfica",
    description:
      "Usted mantiene la propiedad total y exclusiva de las llaves de cifrado en reposo y en tránsito (AES-256), así como de los pesos de los modelos fine-tuned.",
    badge: "KMS & Vault Dedicado",
  },
  {
    title: "Trazabilidad & Logs Inmutables",
    description:
      "Cada acción ejecutada por nuestros escuadrones agénticos genera un rastro de auditoría transparente y verificable en tiempo real, facilitando auditorías corporativas.",
    badge: "Audit Trails",
  },
];

export default function DataSovereignty() {
  return (
    <section id="seguridad" className="bg-[#05080f] px-6 py-32 border-b border-white/5">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
              Gobernanza & Compliance
            </span>

            <h2 className="mt-8 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Soberanía de Datos & Seguridad de Nivel Enterprise.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-white/60">
              La seguridad no es una capa posterior; es el pilar de ingeniería que salvaguarda el patrimonio intelectual y operativo de su corporación.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {securityFeatures.map((item, index) => (
            <SectionReveal key={item.title} delay={index * 120} direction="up">
              <article className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-[0_0_40px_rgba(0,240,181,0.12)]">
                <div>
                  <span className="inline-block rounded-md bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300">
                    {item.badge}
                  </span>

                  <h3 className="mt-6 text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-xs leading-relaxed text-white/60">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] font-mono text-emerald-400/70">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  <span>Muros Digitales Activos</span>
                </div>

                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
