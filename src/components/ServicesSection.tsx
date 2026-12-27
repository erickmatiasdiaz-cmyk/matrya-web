import SectionReveal from "@/components/SectionReveal";
import ArrowIcon from "@/components/ArrowIcon";
import Link from "next/link";

const services = [
  { number: "01", symbol: "", slug: "web", title: "La web que te representa.", name: "Diseño y desarrollo web", description: "Creamos sitios que explican lo que haces, transmiten el valor de tu negocio y hacen fácil dar el siguiente paso.", example: "¿Tu sitio no explica bien lo que ofreces?", tags: ["Sitios corporativos", "Landing pages", "Experiencia de usuario"] },
  { number: "02", symbol: "▦", slug: "sistema", title: "Tu operación, en orden.", name: "Sistemas a medida", description: "Construimos herramientas para organizar ventas, inventario, clientes y equipos en un solo lugar.", example: "¿Tienes ventas e inventario en varias planillas?", tags: ["Punto de venta", "Gestión interna", "Paneles de control"] },
  { number: "03", symbol: "⌘", slug: "automatizacion", title: "Procesos más simples.", name: "Automatización de procesos", description: "Ordenamos las tareas repetitivas y conectamos los pasos del trabajo diario para ahorrar tiempo y reducir errores.", example: "¿Se te pasan seguimientos o tareas repetidas?", tags: ["Procesos administrativos", "Seguimientos y avisos", "Flujos de trabajo"] },
  { number: "04", symbol: "⤢", slug: "integraciones", title: "Todo conectado, con claridad.", name: "Integraciones y datos", description: "Conectamos tus herramientas, ordenamos la información y creamos soluciones inteligentes para decidir mejor.", example: "¿Copias la misma información entre herramientas?", tags: ["Integraciones", "Dashboards", "Inteligencia artificial"] },
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="agency-section services-premium" aria-labelledby="services-title">
      <div className="agency-container">
        <SectionReveal><div className="section-heading"><div><span className="agency-eyebrow">01 / Lo que hacemos</span><h2 id="services-title">De una idea a una solución.<br /><em>Todo más simple.</em></h2></div><p>¿Pierdes tiempo en seguimientos, planillas o tareas repetidas? Diseñamos soluciones digitales para que tu negocio trabaje con menos fricción.</p></div></SectionReveal>
        <div className="services-editorial">
          {services.map(service => <SectionReveal key={service.number} delay={Number(service.number) * 60} className={`service-slot service-slot-${service.number}`}><article className="service-editorial"><div className="service-index"><span>{service.number}</span>{service.number === "01" ? <ArrowIcon /> : <span aria-hidden="true">{service.symbol}</span>}</div><p className="service-name">{service.name}</p><h3>{service.title}</h3><p className="service-description">{service.description}</p><p className="service-example">{service.example}</p><ul>{service.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>{service.slug === "automatizacion" && <a href="#automatizacion" className="service-demo-link">Ver la simulación de cotización <ArrowIcon /></a>}<Link href={`/?interes=${service.slug}#contacto`} className="agency-link">Quiero resolverlo <span className="sr-only">con {service.name}</span><ArrowIcon /></Link></article></SectionReveal>)}
        </div>
      </div>
    </section>
  );
}
