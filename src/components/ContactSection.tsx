"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { whatsappDisplay, whatsappUrl } from "@/lib/contact";
import ArrowIcon from "@/components/ArrowIcon";

const interestOptions = ["web", "sistema", "automatizacion", "integraciones"];
const interestLabels: Record<string, string> = { web: "Diseño y desarrollo web", sistema: "Sistemas a medida", automatizacion: "Automatización de procesos", integraciones: "Integraciones y datos", otro: "Otro tema" };
const projectNames: Record<string, string> = { vecipos: "VeciPOS", deaqui: "Deaquí", "agenda-clinica": "Agenda Clínica" };

interface ContactSectionProps {
  initialInterest?: string;
  initialProjectReference?: string;
}

export default function ContactSection({ initialInterest = "", initialProjectReference = "" }: ContactSectionProps) {
  const [errorMessage, setErrorMessage] = useState("");
  const [interest, setInterest] = useState(interestOptions.includes(initialInterest) ? initialInterest : "");
  const projectReference = projectNames[initialProjectReference] ?? "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const selectedInterest = String(data.get("interest") ?? "");
    const selectedProject = String(data.get("reference") ?? "");
    if (!name || !message || data.get("privacy") !== "on") {
      setErrorMessage("Completa tu nombre y consulta, y acepta el aviso de privacidad.");
      const field = !name ? "name" : !message ? "message" : "privacy";
      (form.elements.namedItem(field) as HTMLElement | null)?.focus();
      return;
    }
    setErrorMessage("");
    const details = [
      "Hola MATRYA, quiero conversar sobre una solución para mi negocio.",
      "",
      `Nombre: ${name}`,
      ...(email ? [`Correo: ${email}`] : []),
      ...(selectedInterest ? [`Tema: ${interestLabels[selectedInterest] ?? selectedInterest}`] : []),
      ...(selectedProject ? [`Proyecto de referencia: ${selectedProject}`] : []),
      "",
      message,
    ];
    window.location.assign(whatsappUrl(details.join("\n")));
  }

  const fieldClass = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 placeholder-slate-500 transition-colors focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-blue-500/20";

  return (
    <section id="contacto" aria-labelledby="contact-title" className="agency-section contact-premium">
      <div className="agency-container contact-layout">
        <div className="contact-intro">
          <span className="agency-eyebrow">08 / Tu próximo proyecto</span>
          <h2 id="contact-title" className="contact-heading">Una idea<br />merece <em>avanzar.</em></h2>
          <p className="contact-lead">Hablemos de lo que quieres mejorar y encontremos una forma clara de hacerlo realidad.</p>
          <div className="contact-steps" role="group" aria-label="Cómo trabajamos tu consulta">
            <div className="contact-step">
              <span>01</span>
              <strong>Cuéntanos</strong>
              <p>Qué necesitas y qué quieres lograr.</p>
            </div>
            <div className="contact-step">
              <span>02</span>
              <strong>Lo ordenamos</strong>
              <p>Convertimos la idea en un camino posible.</p>
            </div>
            <div className="contact-step">
              <span>03</span>
              <strong>Avanzamos</strong>
              <p>Te proponemos el siguiente paso.</p>
            </div>
          </div>
          <a href={whatsappUrl("Hola, quiero conversar sobre un proyecto con MATRYA.")} target="_blank" rel="noopener noreferrer" className="contact-whatsapp">
            <span className="contact-whatsapp-mark"><ArrowIcon /></span>
            <span>
              <small>¿Prefieres escribir directamente?</small>
              <strong>Conversemos por WhatsApp</strong>
              <span>{whatsappDisplay}</span>
            </span>
            <span className="contact-whatsapp-arrow"><ArrowIcon /></span>
          </a>
        </div>
          <div className="contact-form-panel">
          <div className="contact-panel-head">
            <div className="contact-panel-topline"><span>Hablemos claro</span><span>01 / 01</span></div>
            <div className="contact-panel-brand">
              <Image src="/matrya-icon.png" alt="" width={44} height={28} sizes="44px" className="h-7 w-11 object-contain" />
              <span>MATRYA</span>
            </div>
            <h3>Empecemos tu proyecto</h3>
            <p id="contact-help">Cuéntanos qué tienes en mente. Te responderemos con una conversación clara y el siguiente paso.</p>
          </div>
          <div className="contact-form-body">
            <noscript><p>Para preparar tu consulta, activa JavaScript o utiliza el enlace directo a WhatsApp.</p></noscript>
            <form onSubmit={handleSubmit} aria-describedby="contact-help" className="contact-form">
              <p role="alert" className={errorMessage ? "contact-form-error" : "sr-only"}>{errorMessage}</p>
              <div className="contact-field-grid">
                <div>
                  <label htmlFor="contact-name">Nombre <span>(obligatorio)</span></label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} placeholder="Tu nombre" required className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="contact-email">Correo electrónico <span>(opcional)</span></label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="tu@correo.com" className={fieldClass} />
                </div>
              </div>
              <div>
                <label htmlFor="contact-interest">¿Qué tema te interesa? <span>(opcional)</span></label>
                <select id="contact-interest" name="interest" value={interest} onChange={event => setInterest(event.target.value)} className={fieldClass}>
                  <option value="">Elige un tema o déjalo en blanco</option>
                  <option value="web">Diseño y desarrollo web</option>
                  <option value="sistema">Sistemas a medida</option>
                  <option value="automatizacion">Automatización de procesos</option>
                  <option value="integraciones">Integraciones y datos</option>
                  <option value="otro">Otro tema</option>
                </select>
                <input type="hidden" name="reference" value={projectReference} />
                {projectReference && <p className="contact-project-context" aria-live="polite">Tomando {projectReference} como referencia. Puedes cambiar el tema antes de continuar.</p>}
              </div>
              <div>
                <label htmlFor="contact-message">¿Qué quieres mejorar? <span>(obligatorio)</span></label>
                <textarea id="contact-message" name="message" rows={4} maxLength={1500} placeholder="Cuéntanos qué necesitas para tu negocio" required className={fieldClass + " resize-y"} />
              </div>
              <div className="contact-privacy">
                <input id="contact-privacy" name="privacy" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#0066FF]" />
                <label htmlFor="contact-privacy">He leído el <a href="/privacidad" target="_blank" rel="noopener noreferrer">aviso de privacidad<span className="sr-only"> (se abre en otra pestaña)</span></a> y acepto compartir estos datos con MATRYA por WhatsApp para responder mi consulta.</label>
              </div>
              <button type="submit" className="contact-submit">Continuar por WhatsApp <ArrowIcon direction="right" /></button>
              <p className="contact-form-note">Se abrirá WhatsApp. Revisa el mensaje y pulsa Enviar para hacérnoslo llegar.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
