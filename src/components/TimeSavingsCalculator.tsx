"use client";

import { useState } from "react";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";
import { whatsappUrl } from "@/lib/contact";

const currency = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 });

export default function TimeSavingsCalculator() {
  const [minutesPerDay, setMinutesPerDay] = useState(60);
  const [workdays, setWorkdays] = useState(22);
  const [automatablePercent, setAutomatablePercent] = useState(50);
  const [hourlyValue, setHourlyValue] = useState("");

  const monthlyHours = (minutesPerDay * workdays * automatablePercent) / 6000;
  const monthlyValue = hourlyValue ? monthlyHours * Number(hourlyValue) : null;
  const shareMessage = `Hola MATRYA, hice una estimación de tiempo para mi negocio.\n\nTareas repetidas: ${minutesPerDay} min/día\nDías trabajados: ${workdays} al mes\nParte estimada a automatizar: ${automatablePercent}%\nTiempo potencial: ${currency.format(monthlyHours)} horas al mes${monthlyValue === null ? "" : `\nValor estimado: $${currency.format(monthlyValue)} CLP al mes`}\n\nMe gustaría revisar si este proceso se puede mejorar.`;

  return (
    <section id="calculadora" className="agency-section savings-calculator" aria-labelledby="calculator-title">
      <div className="agency-container">
        <SectionReveal>
          <div className="section-heading">
            <div><span className="agency-eyebrow">04 / Estima el tiempo</span><h2 id="calculator-title">¿Cuánto tiempo<br /><em>podrías recuperar?</em></h2></div>
            <p>Haz una estimación con tus propios datos. El resultado sirve para dimensionar una oportunidad, no es una promesa de ahorro.</p>
          </div>
        </SectionReveal>

        <SectionReveal delay={70}>
          <div className="savings-calculator-card">
            <div className="savings-inputs">
              <label className="savings-field" htmlFor="calc-minutes"><span><strong>Tiempo en tareas repetidas</strong><small>Minutos al día</small></span><span className="savings-value">{minutesPerDay} min</span><input id="calc-minutes" type="range" min="0" max="240" step="15" value={minutesPerDay} onChange={event => setMinutesPerDay(Number(event.target.value))} /></label>
              <label className="savings-field" htmlFor="calc-days"><span><strong>Días de trabajo al mes</strong><small>Usa tu promedio</small></span><span className="savings-value">{workdays} días</span><input id="calc-days" type="range" min="1" max="31" step="1" value={workdays} onChange={event => setWorkdays(Number(event.target.value))} /></label>
              <label className="savings-field" htmlFor="calc-percent"><span><strong>Parte que estimas automatizar</strong><small>Supuesto que puedes ajustar</small></span><span className="savings-value">{automatablePercent}%</span><input id="calc-percent" type="range" min="0" max="100" step="5" value={automatablePercent} onChange={event => setAutomatablePercent(Number(event.target.value))} /></label>
              <label className="savings-rate-field" htmlFor="calc-hourly-value"><span><strong>Valor estimado de una hora</strong><small>Opcional · CLP</small></span><input id="calc-hourly-value" type="number" min="0" step="1000" inputMode="numeric" value={hourlyValue} onChange={event => setHourlyValue(event.target.value)} placeholder="Ej. 7000" />
              </label>
            </div>
            <div className="savings-result" aria-live="polite" aria-atomic="true">
              <span className="agency-eyebrow">TU ESTIMACIÓN MENSUAL</span>
              <strong className="savings-hours">{currency.format(monthlyHours)} <small>horas</small></strong>
              <p>de tiempo potencialmente liberado, según los datos que ingresaste.</p>
              <div className="savings-money"><span>Valor estimado de ese tiempo</span><strong>{monthlyValue === null ? "Agrega un valor por hora" : `$${currency.format(monthlyValue)} CLP`}</strong></div>
              <p className="savings-disclaimer">No incluye costos de implementación ni operación. El porcentaje es una hipótesis que se debe validar revisando el proceso.</p>
              <Link href="/?interes=automatizacion#contacto" className="agency-button">Evaluar mi proceso <span aria-hidden="true">↗</span></Link>
              <a href={whatsappUrl(shareMessage)} target="_blank" rel="noopener noreferrer" className="savings-share-link">Compartir esta estimación por WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
