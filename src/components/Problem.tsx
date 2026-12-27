import SectionReveal from "@/components/SectionReveal";

const problems = [
  {
    title: "Webs lentas que espantan a tus clientes",
    text: "Sitios desarrollados en plantillas sobrecargadas que tardan segundos en cargar, transmiten poca credibilidad y tienen tasas de rebote superiores al 70%.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    title: "Leads perdidos por respuestas tardías",
    text: "Si tardas más de 5 minutos en responder un contacto o WhatsApp, la probabilidad de cerrar la venta cae un 80%. Tu competencia responde antes.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Equipo comercial saturado de tareas manuales",
    text: "Tu personal pasa horas respondiendo preguntas frecuentes, filtrando prospectos sin presupuesto y coordinando citas a mano en lugar de cerrar acuerdos.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    title: "Incertidumbre sobre cómo rentabilizar la IA",
    text: "Todo el mundo habla de Inteligencia Artificial, pero pocas empresas cuentan con el partner técnico para integrarla con propósito y retorno de inversión real.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
];

export default function Problem() {
  return (
    <section id="problema" className="px-6 py-32 bg-[#0E1424]">
      <div className="max-w-6xl mx-auto">

        <SectionReveal>
          <div className="text-center mb-20">
            <span className="inline-flex rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
              El dilema digital
            </span>
            <h2 className="mt-8 text-3xl md:text-5xl font-semibold leading-tight text-white">
              Tener una web tradicional ya no alcanza.
              <span className="block mt-4 shimmer-text">
                Necesitas diseño de impacto y automatización con IA.
              </span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-10">
          {problems.map((item, index) => (
            <SectionReveal key={item.title} delay={index * 100}>
              <article
                className="group relative p-8 rounded-xl bg-black/30 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-emerald-400/30 hover:shadow-[0_0_40px_rgba(0,240,181,0.12)] focus-within:border-emerald-400/30"
                tabIndex={0}
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400 transition-colors duration-300 group-hover:bg-emerald-400/20">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-white transition-colors duration-300 group-hover:text-white">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 transition-colors duration-300 group-hover:text-gray-300 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>

                <div
                  className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-emerald-400/0 to-cyan-400/0 opacity-0 transition-opacity duration-500 group-hover:from-emerald-400/[0.03] group-hover:to-cyan-400/[0.03] group-hover:opacity-100"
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
