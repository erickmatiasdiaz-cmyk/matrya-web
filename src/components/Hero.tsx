"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ArrowIcon from "./ArrowIcon";

const heroCards = [
  {
    id: "entender",
    number: "01",
    phase: "ENTENDER",
    label: "ESTRATEGIA",
    eyebrow: "MATRYA / ESTRATEGIA",
    title: "Una idea.",
    emphasis: "Un punto de partida.",
    footer: "ESTRATEGIA",
    caption: "Entender antes de construir.",
  },
  {
    id: "disenar",
    number: "02",
    phase: "DISEÑAR",
    label: "DISEÑO",
    eyebrow: "MATRYA / DISEÑO",
    title: "Una forma.",
    emphasis: "Todo empieza a encajar.",
    footer: "DISEÑO",
    caption: "Dar forma a lo esencial.",
  },
  {
    id: "construir",
    number: "03",
    phase: "CONSTRUIR",
    label: "DESARROLLO",
    eyebrow: "MATRYA / DESARROLLO",
    title: "Una solución.",
    emphasis: "Lista para avanzar.",
    footer: "DISEÑO + TECNOLOGÍA",
    caption: "De la visión a lo tangible.",
  },
] as const;

export default function Hero() {
  const [activeCard, setActiveCard] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isPaused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let intervalId: number | undefined;
    const updatePlayback = () => {
      window.clearInterval(intervalId);
      if (inView && !motion.matches && !document.hidden) {
        intervalId = window.setInterval(() => setIsTransitioning(true), 4000);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    });
    if (heroRef.current) observer.observe(heroRef.current);
    motion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      window.clearInterval(intervalId);
      observer.disconnect();
      motion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, [isPaused]);

  function finishTransition() {
    setActiveCard((current) => (current + 1) % heroCards.length);
    setIsTransitioning(false);
  }

  const currentCard = heroCards[activeCard];

  return (
    <section ref={heroRef} id="hero" className="agency-hero" aria-labelledby="hero-title">
      <div className="agency-container">
        <div className="hero-topline"><span><i /> Agencia de diseño y tecnología</span><span>Ideas con dirección. Tecnología con propósito.</span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <h1 id="hero-title">Tu negocio.<br />Menos tareas.<br /><em>Más tiempo.</em></h1>
            <p>Diseñamos páginas web, sistemas y automatizaciones para que tu negocio trabaje con menos tareas manuales y más claridad.</p>
            <div className="hero-actions"><Link className="agency-button agency-button-light" href="/?interes=automatizacion#contacto">Quiero automatizar una tarea <ArrowIcon /></Link><a className="agency-link light-link" href="#proyectos">Ver proyectos <ArrowIcon direction="down" /></a></div>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
            <div className="art-label label-top"><span className="art-dot" /> {currentCard.label}</div>
            <div role="img" aria-label={`MATRYA: ${currentCard.label.toLowerCase()}. ${currentCard.title} ${currentCard.emphasis}`} className={`hero-deck${isTransitioning ? " hero-deck-dealing" : ""}`}>
            {heroCards.map((card, index) => {
              const position = (index - activeCard + heroCards.length) % heroCards.length;
              const cardClass = position === 0 ? "sheet-front" : position === 1 ? "sheet-middle" : "sheet-back";
              const transitionClass = isTransitioning
                ? position === 0
                  ? "sheet-leaving"
                  : "sheet-advancing"
                : "";

              return (
                <div
                  className={`art-sheet sheet-card sheet-${card.id} ${cardClass} ${transitionClass}`}
                  key={card.id}
                  aria-hidden={position !== 0}
                  onAnimationEnd={(event) => {
                    if (event.target === event.currentTarget && event.animationName === "sheet-front-to-back") {
                      finishTransition();
                    }
                  }}
                >
                  <div className="sheet-card-content">
                    <div className="sheet-heading"><span>{card.number} / {card.phase}</span><ArrowIcon /></div>
                    <Image src="/matrya-icon.png" width={160} height={105} sizes="160px" alt="" className="art-logo" priority={index === 0} />
                    <p>{card.title}<br /><strong>{card.emphasis}</strong></p>
                    <div className="sheet-foot"><span>{card.footer}</span><span className="sheet-signal"><i /><i /><i /></span></div>
                  </div>
                </div>
              );
            })}
            </div>
            <div className="art-label label-bottom"><span>{currentCard.number} / {currentCard.phase}</span><span className="art-arrow"><ArrowIcon /></span></div>
            <span className="art-caption">{currentCard.caption}</span>
            <button type="button" className="hero-motion-toggle" aria-pressed={isPaused} onClick={() => setIsPaused((paused) => !paused)}>
              {isPaused ? "Reanudar tarjetas" : "Pausar tarjetas"}
            </button>
          </div>
        </div>
        <div className="hero-bottom"><span>DISEÑO WEB / SISTEMAS / AUTOMATIZACIÓN</span><a href="#servicios">Encuentra una solución para tu negocio <ArrowIcon direction="down" /></a></div>
      </div>
    </section>
  );
}
