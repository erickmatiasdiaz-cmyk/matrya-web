import SectionReveal from "@/components/SectionReveal";

const outcomes = [
  {
    eyebrow: "Conversión Superior",
    title: "Sitios que cautivan y convierten el tráfico en prospectos reales.",
    text: "Diseño visual de autor, tiempos de carga instantáneos y llamados a la acción estratégicos que multiplican la tasa de contacto y reducen el costo por lead.",
  },
  {
    eyebrow: "Atención Inmediata 24/7",
    title: "Respuestas en menos de 2 segundos para no perder ni una venta.",
    text: "Nuestros agentes de Inteligencia Artificial atienden de día y de noche, respondiendo con precisión y guiando al prospecto hacia la reunión o compra.",
  },
  {
    eyebrow: "Eficiencia Operativa",
    title: "Cientos de horas al mes liberadas de tareas repetitivas.",
    text: "Automatizamos la calificación de leads, cotizaciones iniciales y agendamiento para que tu equipo se enfoque en negociar y cerrar clientes.",
  },
  {
    eyebrow: "Autoridad de Marca",
    title: "Una presencia digital que te posiciona por encima de tu sector.",
    text: "No compitas por precio. Una plataforma web de clase mundial y atención con IA proyectan solidez, confianza y vanguardia tecnológica indiscutible.",
  },
];

export default function Impact() {
  return (
    <section id="impacto" className="bg-[#0e1424] px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.35fr]">
          <SectionReveal direction="right">
            <div>
              <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
                Retorno de Inversión
              </span>

              <h2 className="mt-8 text-3xl font-semibold leading-tight text-white md:text-5xl">
                El diseño vende.
                <span className="mt-4 block shimmer-text">
                  La Inteligencia Artificial escala.
                </span>
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/60">
                La combinación de una presencia web de alto impacto y automatizaciones con IA transforma cómo tus clientes perciben tu empresa y multiplica tu capacidad comercial.
              </p>
            </div>
          </SectionReveal>

          <div className="grid gap-6 md:grid-cols-2">
            {outcomes.map((item, index) => (
              <SectionReveal key={item.title} delay={index * 100} direction="up">
                <article
                  className="group relative rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8 backdrop-blur-sm transition-all duration-300 hover:border-emerald-400/35 hover:shadow-[0_0_40px_rgba(0,240,181,0.12)] focus-within:border-emerald-400/35"
                  tabIndex={0}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300/80">
                    {item.eyebrow}
                  </span>

                  <h3 className="mt-6 text-2xl font-semibold leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-white/60">
                    {item.text}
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
