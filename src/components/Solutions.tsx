import SectionReveal from "@/components/SectionReveal";

const solutions = [
  {
    label: "Diseño & Desarrollo Web",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    pain: "Tu sitio actual no proyecta el valor real de tu empresa ni convierte visitas en ventas.",
    title: "Sitios web de alta gama que posicionan tu marca y multiplican clientes.",
    text: "Diseñamos interfaces exclusivas, ultra-rápidas y optimizadas para SEO y conversión. Desarrolladas con Next.js y React para asegurar tiempos de carga menores a 1 segundo y máxima credibilidad.",
    items: [
      "Diseño visual de autor a medida (sin plantillas genéricas)",
      "Velocidad extrema y puntuación 99+ en Google PageSpeed",
      "Arquitectura persuasiva orientada a la venta y captación",
      "Optimización SEO técnico y adaptabilidad móvil absoluta",
    ],
    idealFor: "Ideal para empresas y profesionales que buscan proyectar una imagen premium y captar prospectos calificados.",
  },
  {
    label: "Inteligencia Artificial Comercial",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    pain: "Pierdes ventas por no responder al instante fuera de horario laboral.",
    title: "Agentes de IA que atienden, califican y agendan en Web y WhatsApp.",
    text: "Entrenamos asistentes inteligentes personalizados con toda la información de tus servicios, precios y políticas. Atienden con lenguaje natural en segundos y agendan reuniones directamente en tu calendario comercial.",
    items: [
      "Integración nativa en WhatsApp Business y Sitio Web",
      "Entrenamiento con la documentación y ofertas de tu negocio",
      "Calificación automática de presupuesto e interés del lead",
      "Agendamiento directo sincronizado con Google Calendar",
    ],
    idealFor: "Pensado para empresas que reciben consultas frecuentes y necesitan captar y cerrar clientes sin demoras 24/7.",
  },
  {
    label: "Automatización & Procesos IA",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    pain: "Tu equipo pierde horas redactando cotizaciones y pasando datos a mano.",
    title: "Automatizaciones con IA que eliminan el trabajo operativo repetitivo.",
    text: "Conectamos tu presencia web con modelos de IA y herramientas como n8n/Make para generar cotizaciones al instante, clasificar leads y enviar seguimientos automáticos sin intervención manual.",
    items: [
      "Cotizadores y generadores de propuestas con IA en tiempo real",
      "Sincronización automática con tu CRM (HubSpot, Notion, Sheets)",
      "Clasificación inteligente y scoring de clientes potenciales",
      "Flujos de seguimiento y reactivación sin esfuerzo del equipo",
    ],
    idealFor: "Para empresas en crecimiento que necesitan aumentar su volumen de ventas sin multiplicar sus costos de personal.",
  },
];

export default function Solutions() {
  return (
    <section id="soluciones" className="bg-[#0b0f17] px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
              Nuestros Servicios
            </span>

            <h2 className="mt-8 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Diseño de clase mundial potenciado con la potencia de la IA.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-white/60">
              No creamos webs estáticas ni vendemos tecnología sin sentido. Construimos <strong className="text-white/80">activos digitales de alto rendimiento</strong> que atraen visitas, capturan prospectos y automatizan tus ventas las 24 horas del día.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <SectionReveal key={solution.title} delay={index * 100} direction="up">
              <article
                className="group relative flex flex-col rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/35 hover:shadow-[0_0_40px_rgba(0,240,181,0.12)] focus-within:border-emerald-400/35 focus-within:shadow-[0_0_40px_rgba(0,240,181,0.12)]"
                tabIndex={0}
              >
                {/* Icono */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400 transition-colors duration-300 group-hover:bg-emerald-400/20">
                  {solution.icon}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300/80">
                    {solution.label}
                  </span>
                  <span className="h-px w-14 bg-gradient-to-r from-emerald-400/70 to-transparent" />
                </div>

                {/* Pain point */}
                <p className="mt-6 text-sm font-medium italic text-white/40">
                  {solution.pain}
                </p>

                <h3 className="mt-4 text-2xl font-semibold leading-snug text-white">
                  {solution.title}
                </h3>

                <p className="mt-5 leading-relaxed text-white/60">
                  {solution.text}
                </p>

                {/* Features list */}
                <ul className="mt-6 space-y-3 border-t border-white/8 pt-6 text-sm text-white/55">
                  {solution.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Ideal for */}
                <p className="mt-6 text-xs leading-relaxed text-white/35">
                  {solution.idealFor}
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
    </section>
  );
}
