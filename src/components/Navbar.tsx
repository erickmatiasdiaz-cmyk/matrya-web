"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import NavbarSocials from "./NavbarSocials";
import ArrowIcon from "./ArrowIcon";
import "./Navbar.css";

const navItems = [
  { href: "#servicios", label: "Servicios", caption: "Lo que podemos hacer" },
  { href: "#proyectos", label: "Proyectos", caption: "Ideas que toman forma" },
  { href: "#nosotros", label: "Nosotros", caption: "El estudio detrás de la idea" },
  { href: "#contacto", label: "Contacto", caption: "El comienzo de algo bueno" },
];

export default function Navbar() {
  const pathname = usePathname();
  const sectionHref = (hash: string) => pathname === "/" ? hash : `/${hash}`;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      let current = "";
      if (pathname === "/") {
        for (const item of navItems) {
          const section = document.getElementById(item.href.slice(1));
          if (section && section.getBoundingClientRect().top <= 160) current = item.href;
        }
      }
      setActiveHref(current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isMenuOpen]);

  // Restore focus before the browser performs the link's native anchor scroll.
  function closeMenu() {
    dialogRef.current?.close();
    setIsMenuOpen(false);
  }

  return (
    <header className={`site-navigation${scrolled ? " is-scrolled" : ""}`}>
      <nav className="nav-shell" aria-label="Navegación principal">
        <a href={sectionHref("#hero")} className="nav-brand" aria-label="MATRYA Inicio">
          <span className="nav-brand-image">
            <Image src="/matrya-logo-horizontal.png" alt="MATRYA" fill sizes="(max-width: 1023px) 220px, 272px" preload />
          </span>
          <span className="nav-brand-caption" aria-hidden="true">Ideas con dirección<span />Tecnología con propósito</span>
        </a>

        <div className="nav-links">
          {navItems.map(item => (
            <a key={item.href} href={sectionHref(item.href)} className="nav-link" aria-current={activeHref === item.href ? "location" : undefined}>
              <span className="nav-link-dot" aria-hidden="true" />{item.label}
            </a>
          ))}
        </div>

        <NavbarSocials className="nav-desktop-socials" />

        <button ref={menuButtonRef} type="button" onClick={() => setIsMenuOpen(true)} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" aria-haspopup="dialog" aria-label="Abrir menú" className="nav-menu-toggle">
          <span className="nav-toggle-lines" aria-hidden="true"><span /><span /></span>
        </button>
      </nav>

      <dialog ref={dialogRef} id="mobile-navigation" className="nav-mobile-dialog" aria-label="Menú de MATRYA" onCancel={event => { event.preventDefault(); closeMenu(); }} onKeyDown={event => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLAnchorElement | HTMLButtonElement>("a[href], button:not([disabled])");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }} onClick={event => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeMenu();
      }}>
        <div className="nav-mobile-content">
          <div className="nav-mobile-head">
            <a href={sectionHref("#hero")} onClick={closeMenu} className="nav-mobile-brand" aria-label="MATRYA Inicio">
              <Image src="/matrya-logo-horizontal.png" alt="MATRYA" fill sizes="(max-width: 359px) 190px, 228px" />
            </a>
            <button type="button" onClick={closeMenu} className="nav-mobile-close" aria-label="Cerrar menú" autoFocus><span aria-hidden="true">×</span></button>
          </div>
          <p className="nav-mobile-eyebrow"><span aria-hidden="true" />Una idea. Todas sus posibilidades.</p>

          <nav className="nav-mobile-links" aria-label="Navegación móvil">
            {navItems.map((item, index) => (
              <a key={item.href} href={sectionHref(item.href)} onClick={closeMenu} aria-current={activeHref === item.href ? "location" : undefined}>
                <span className="nav-mobile-index" aria-hidden="true">0{index + 1}</span>
                <span className="nav-mobile-label">{item.label}<small>{item.caption}</small></span>
                <span className="nav-mobile-arrow"><ArrowIcon /></span>
              </a>
            ))}
          </nav>

          <NavbarSocials className="nav-mobile-socials" onNavigate={closeMenu} />

          <div className="nav-mobile-bottom">
            <a href={sectionHref("#contacto")} onClick={closeMenu} className="nav-mobile-cta"><span><small>¿Una idea en mente?</small>Hagámosla realidad.</span><ArrowIcon /></a>
            <p>Diseño + desarrollo + automatización</p>
          </div>
          <Image src="/matrya-icon.png" alt="" width={464} height={280} sizes="300px" className="nav-mobile-watermark" aria-hidden="true" />
        </div>
      </dialog>

      <noscript>
        <style>{" .nav-menu-toggle { display: none; } @media (max-width: 1023px) { html { scroll-padding-top: 150px; } }"}</style>
        <nav className="nav-nojs" aria-label="Enlaces de navegación">{navItems.map(item => <a key={item.href} href={sectionHref(item.href)}>{item.label}</a>)}</nav>
      </noscript>
    </header>
  );
}
