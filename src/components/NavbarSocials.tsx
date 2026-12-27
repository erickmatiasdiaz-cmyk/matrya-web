import { whatsappUrl } from "@/lib/contact";

export default function NavbarSocials({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <div className={`nav-socials ${className}`} role="group" aria-label="Redes y contacto de MATRYA">
      <span className="nav-social-label">Conectemos</span>
      <div className="nav-social-icons">
        <a
          href="https://www.instagram.com/matrya.io/"
          onClick={onNavigate}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram de MATRYA (se abre en otra pestaña)"
          title="Instagram · @matrya.io"
          className="nav-social-link"
        >
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" focusable="false">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a
          href={whatsappUrl("Hola MATRYA, me gustaría conversar sobre un proyecto para mi negocio.")}
          onClick={onNavigate}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp de MATRYA (se abre en otra pestaña)"
          title="WhatsApp de MATRYA"
          className="nav-social-link"
        >
          <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M19.05 4.94A9.87 9.87 0 0 0 12 2a9.94 9.94 0 0 0-8.67 14.8L2 22l5.38-1.3A9.94 9.94 0 0 0 12 22a10 10 0 0 0 7.05-17.06Zm-7.05 15.37a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.2.77.86-3.12-.2-.32A8.27 8.27 0 1 1 12 20.31Zm4.53-6.2c-.25-.13-1.47-.73-1.7-.82-.23-.08-.4-.12-.56.13-.17.25-.65.82-.8.99-.15.17-.3.19-.56.06-.25-.12-1.07-.39-2.03-1.26-.75-.66-1.26-1.48-1.41-1.73-.15-.25-.02-.39.11-.52.12-.12.25-.3.37-.45.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.41-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.75.59.25 1.05.4 1.41.51.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.19.21-.59.21-1.1.15-1.19-.07-.1-.23-.15-.48-.28Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
