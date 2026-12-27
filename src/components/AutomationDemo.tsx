"use client";

import { useState } from "react";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";
import ArrowIcon from "@/components/ArrowIcon";

const stages = ["Cotización enviada", "Esperando respuesta", "Siguiente paso"];

export default function AutomationDemo() {
  const [stage, setStage] = useState(0);
  const [outcome, setOutcome] = useState<"responded" | "no-response" | null>(null);

  function resetDemo() {
    setStage(0);
    setOutcome(null);
  }

  return (
    <section id="automatizacion" className="agency-section automation-demo" aria-labelledby="automation-title">
      <div className="agency-container">
        <SectionReveal>
          <div className="section-heading">
            <div><span className="agency-eyebrow">02 / Automatización en acción</span><h2 id="automation-title">Menos seguimientos.<br /><em>Más tiempo para avanzar.</em></h2></div>
            <p>Así podría funcionar un recordatorio de cotizaciones. Explora el ejemplo y mira dónde una persona conserva el control.</p>
          </div>
        </SectionReveal>

        <SectionReveal delay={80}>
          <div className="automation-demo-card">
            <div className="automation-demo-context">
              <span className="automation-demo-label">SIMULACIÓN CON DATOS FICTICIOS</span>
              <h3>Seguimiento de una cotización</h3>
              <p>Una persona del equipo envía una cotización y la automatización ayuda a recordar el siguiente paso.</p>
              <ol className="automation-stage-list" aria-label="Etapas de la simulación">
                {stages.map((label, index) => <li key={label} className={stage >= index ? "is-current" : ""}><span>{String(index + 1).padStart(2, "0")}</span>{label}</li>)}
              </ol>
              <Link href="/?interes=automatizacion#contacto" className="agency-link">Quiero ordenar mis seguimientos <ArrowIcon /></Link>
            </div>

            <div className="automation-demo-screen" aria-label="Panel de demostración">
              <div className="automation-screen-top"><span><i /> Flujo de ejemplo</span><span>DEMO</span></div>
              <div className="automation-quote-card">
                <div className="automation-quote-mark">COTIZACIÓN <span>#DEMO-024</span></div>
                <strong>Servicio solicitado</strong>
                <span>Propuesta preparada para revisión</span>
                <div className="automation-quote-footer"><span>Estado</span><strong>{stage === 0 ? "Lista para enviar" : stage === 1 ? "Enviada · esperando respuesta" : outcome === "responded" ? "Respuesta recibida" : "Recordatorio pendiente de revisión"}</strong></div>
              </div>
              <div className="automation-demo-message" aria-live="polite" aria-atomic="true">
                {stage === 0 && <><span className="automation-message-index">PASO 01</span><p>El equipo envía la cotización y queda registrado cuándo hacer el seguimiento.</p></>}
                {stage === 1 && <><span className="automation-message-index">PASO 02</span><p>Cuando llega el momento, el flujo comprueba si ya hubo respuesta. ¿Qué ocurrió?</p></>}
                {stage === 2 && outcome === "responded" && <><span className="automation-message-index">PASO 03 · RESPONDIÓ</span><p>Se detiene el recordatorio y se deja la respuesta lista para que el vendedor continúe.</p></>}
                {stage === 2 && outcome === "no-response" && <><span className="automation-message-index">PASO 03 · SIN RESPUESTA</span><p>Se prepara un recordatorio para que el vendedor lo revise antes de contactar.</p></>}
              </div>
              <div className="automation-demo-actions">
                {stage === 0 && <button type="button" className="agency-button" onClick={() => setStage(1)}>Iniciar simulación <ArrowIcon /></button>}
                {stage === 1 && <div className="automation-outcome-buttons"><button type="button" onClick={() => { setOutcome("responded"); setStage(2); }}>Respondió</button><button type="button" onClick={() => { setOutcome("no-response"); setStage(2); }}>Aún no responde</button></div>}
                {stage === 2 && <button type="button" className="automation-reset" onClick={resetDemo}>Volver a empezar <span aria-hidden="true">↺</span></button>}
              </div>
              <p className="automation-demo-note">Ejemplo conceptual. Los mensajes y reglas se definen con cada negocio.</p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
