"use client";

import { useState, useRef, useEffect } from "react";
import SectionReveal from "@/components/SectionReveal";

interface Message {
  sender: "ai" | "user";
  text: string;
  time: string;
}

const PRESET_QUESTIONS = [
  "¿Cómo un Agente IA aumenta las ventas de mi empresa?",
  "¿Qué diferencia una web con IA de una web tradicional?",
  "¿Se puede integrar en WhatsApp y sincronizar con mi CRM?",
  "¿Cómo empezar y cuánto demora el desarrollo?",
];

const PRESET_ANSWERS: Record<string, string> = {
  "¿Cómo un Agente IA aumenta las ventas de mi empresa?":
    "El 78% de los prospectos le compra a la primera empresa que le responde. Nuestro agente de IA atiende en menos de 2 segundos, califica el presupuesto del cliente, resuelve dudas frecuentes y agenda la reunión directamente en tu calendario comercial, las 24 horas del día.",
  "¿Qué diferencia una web con IA de una web tradicional?":
    "Una web tradicional es un folleto estático que espera pasivamente a que alguien llene un formulario. Una web con IA desarrollada por MATRYA es interactiva, ultra-rápida (Score 99+), y cuenta con un asistente inteligente que guía al visitante hacia la compra y captura leads calificados en tiempo real.",
  "¿Se puede integrar en WhatsApp y sincronizar con mi CRM?":
    "¡Sí, totalmente! Conectamos el agente tanto a tu sitio web como a tu número oficial de WhatsApp Business. Además, sincronizamos cada lead y conversación automáticamente con HubSpot, Notion, Google Sheets o tu CRM preferido.",
  "¿Cómo empezar y cuánto demora el desarrollo?":
    "Iniciamos con un diagnóstico estratégico gratuito para mapear tu proceso comercial. El desarrollo de una web de alta gama y el entrenamiento del modelo de IA toma habitualmente entre 2 a 3 semanas.",
};

interface Props {
  openModal?: () => void;
}

export default function AiDemoWidget({ openModal }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Hola, soy el Asistente de IA de MATRYA. 🚀 Estoy entrenado con el conocimiento de nuestro estudio de diseño web e inteligencia artificial. Hazme una pregunta o elige una opción abajo para ver cómo atiendo a tus futuros clientes.",
      time: "Ahora",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (questionText: string) => {
    const text = questionText.trim();
    if (!text || isTyping) return;

    const userMsg: Message = {
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    setTimeout(() => {
      let aiResponse = PRESET_ANSWERS[text];

      if (!aiResponse) {
        const lower = text.toLowerCase();
        if (lower.includes("precio") || lower.includes("costo") || lower.includes("plan") || lower.includes("valor")) {
          aiResponse = "Ofrecemos proyectos modulares: desde sitios web de alto impacto hasta sistemas integrales con Agentes de IA en WhatsApp y Web. Puedes ver nuestros planes abajo o agendar un diagnóstico personalizado sin costo.";
        } else if (lower.includes("whatsapp") || lower.includes("celular") || lower.includes("contacto")) {
          aiResponse = "El agente puede vincularse directo a tu WhatsApp Business oficial vía API de Meta, respondiendo audios y textos al instante con el tono de tu marca.";
        } else if (lower.includes("clinica") || lower.includes("salud") || lower.includes("doctor")) {
          aiResponse = "Para clínicas y centros médicos, el agente realiza un triaje inicial de la especialidad solicitada, verifica disponibilidad y agenda horas médicas automáticamente sin intervención de recepción.";
        } else if (lower.includes("inmobiliaria") || lower.includes("propiedad") || lower.includes("construccion")) {
          aiResponse = "Para empresas inmobiliarias y constructoras, el agente filtra por presupuesto, ubicación deseada y envía fichas técnicas en PDF por WhatsApp al instante a los prospectos calificados.";
        } else {
          aiResponse = `Excelente consulta sobre "${text}". Implementamos soluciones a medida entrenadas con los datos específicos de tu empresa para automatizar respuestas complejas y captar leads 24/7. Te invitamos a solicitar un diagnóstico gratuito para ver la viabilidad en tu caso.`;
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: aiResponse,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <section id="ia-demo" className="relative bg-[#05080f] px-6 py-28 border-b border-white/5">
      <div className="mx-auto max-w-5xl">
        <SectionReveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Demo Interactiva en Vivo
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Prueba la experiencia de un{" "}
              <span className="shimmer-text">Agente de IA</span> en tu negocio.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-white/60 md:text-lg">
              Así es como tus clientes serán atendidos en tu sitio web o en WhatsApp: sin esperas, con respuestas precisas y enfoque 100% en conversión.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={200}>
          <div className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-[#0a101d] shadow-[0_0_60px_rgba(0,240,181,0.08)]">
            {/* Header de la consola */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#070c16] px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400 font-bold text-sm">
                  IA
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#070c16] bg-emerald-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Matrya Sales Intelligence Agent
                  </h3>
                  <p className="text-xs text-emerald-400/90 font-medium">
                    En línea · Modelo GPT-4o / Claude 3.5 Sonnet
                  </p>
                </div>
              </div>

              {openModal && (
                <button
                  onClick={openModal}
                  className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-400/20"
                >
                  Entrenar mi propio agente
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              )}
            </div>

            {/* Area de Mensajes */}
            <div className="flex flex-col gap-4 p-6 min-h-[320px] max-h-[440px] overflow-y-auto">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col max-w-[85%] ${
                    m.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                  }`}
                >
                  <div
                    className={`rounded-2xl px-5 py-3.5 text-sm leading-relaxed ${
                      m.sender === "user"
                        ? "bg-emerald-400 text-black font-medium rounded-br-none"
                        : "bg-white/[0.06] text-white/90 border border-white/10 rounded-bl-none"
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="mt-1 text-[10px] text-white/30 px-1">
                    {m.time}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div className="mr-auto flex items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-xs text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce" />
                  <span className="ml-2 text-white/50 text-[11px]">Generando respuesta...</span>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Preguntas frecuentes rápidas */}
            <div className="border-t border-white/10 bg-[#070c16]/70 p-4">
              <p className="text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">
                Prueba con un clic:
              </p>
              <div className="flex flex-wrap gap-2">
                {PRESET_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSend(q)}
                    disabled={isTyping}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-white disabled:opacity-50 text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input manual */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputVal);
                }}
                className="mt-4 flex gap-2"
              >
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Escribe tu propia duda o rubro de tu empresa..."
                  disabled={isTyping}
                  className="flex-1 rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/30 focus:border-emerald-400/50 focus:outline-none focus:ring-1 focus:ring-emerald-400/50 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim() || isTyping}
                  className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Preguntar
                </button>
              </form>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
