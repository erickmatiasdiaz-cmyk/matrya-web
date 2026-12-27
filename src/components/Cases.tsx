import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";
import ArrowIcon from "@/components/ArrowIcon";
import ProjectGallery, { type ProjectGalleryImage } from "@/components/ProjectGallery";

type Project = {
  title: string;
  slug: string;
  category: string;
  type: string;
  problem: string;
  solution: string;
  features: string[];
  images: ProjectGalleryImage[];
  logo?: string;
  logoAlt?: string;
  description: string;
};

const projects: Project[] = [
  {
    title: "VeciPOS",
    slug: "vecipos",
    category: "Sistema de gestión",
    type: "POS + ERP para comercios de barrio",
    problem: "Un comercio necesita mantener coordinadas sus ventas, existencias y tareas diarias.",
    solution: "Reunir el punto de venta y la gestión del negocio en una misma plataforma.",
    features: ["Punto de venta", "Control de inventario", "Operación diaria"],
    images: [{ src: "/image/vecipos-dashboard.png", alt: "Panel ilustrativo de gestión de VeciPOS", note: "Vista ilustrativa" }],
    logo: "/image/vecipos.png",
    logoAlt: "Logo de VeciPOS",
    description: "Una plataforma operativa para centralizar ventas, inventario y la gestión diaria de pequeños comercios.",
  },
  {
    title: "Deaquí",
    slug: "deaqui",
    category: "Turismo digital",
    type: "Plataforma turística para la cordillera",
    problem: "La información de destinos, rutas y prestadores turísticos suele estar dispersa.",
    solution: "Conectar la oferta local en una experiencia digital que ayude a descubrir y planificar recorridos.",
    features: ["Destinos", "Rutas y experiencias", "Prestadores locales"],
    images: [
      { src: "/image/deaqui-dashboard.png", alt: "Panel ilustrativo de la plataforma Deaquí", note: "Vista ilustrativa" },
      { src: "/image/deaqui-valle.jpg", alt: "Paisaje de valle cordillerano", note: "Imagen de contexto ilustrativa" },
    ],
    logo: "/image/deaqui-logo.png",
    logoAlt: "Logo de Deaquí",
    description: "Una experiencia para descubrir destinos, planificar recorridos y conectar la oferta turística del territorio.",
  },
  {
    title: "Agenda Clínica",
    slug: "agenda-clinica",
    category: "Salud digital",
    type: "Agenda + ficha clínica electrónica",
    problem: "La atención clínica requiere coordinar agenda, recepción, pagos y registro del paciente.",
    solution: "Integrar las etapas de atención en una herramienta de gestión para el equipo de la clínica.",
    features: ["Agenda y recepción", "Ficha clínica", "Pagos y atención"],
    images: [
      { src: "/image/agenda-dashboard.png", alt: "Panel ilustrativo de Agenda Clínica", note: "Vista ilustrativa" },
      { src: "/image/agenda-clinica.jpg", alt: "Profesionales de salud en una clínica", note: "Imagen de contexto ilustrativa" },
    ],
    description: "Un sistema integral para coordinar agenda, recepción, atención profesional, pagos y fichas clínicas.",
  },
];

export default function Cases() {
  const [featured, ...secondary] = projects;

  return (
    <section id="proyectos" className="agency-section projects-premium" aria-labelledby="projects-title">
      <div className="agency-container">
        <SectionReveal>
          <div className="section-heading">
            <div><span className="agency-eyebrow">03 / Portafolio</span><h2 id="projects-title">Proyectos que<br /><em>resuelven de verdad.</em></h2></div>
            <p>Soluciones digitales creadas alrededor de los desafíos reales de cada negocio. Tecnología útil, diseñada para el trabajo de todos los días.</p>
          </div>
        </SectionReveal>

        <div className="project-portfolio">
          <SectionReveal>
            <article className="project-featured">
              <ProjectGallery title={featured.title} category={featured.category} index={0} logo={featured.logo} logoAlt={featured.logoAlt} images={featured.images} />
              <div className="project-copy project-copy-featured">
                <span className="agency-eyebrow">{featured.type}</span>
                <h3>{featured.title}</h3>
                <p className="project-description">{featured.description}</p>
                <div className="project-story"><p><strong>El desafío</strong>{featured.problem}</p><p><strong>La solución</strong>{featured.solution}</p></div>
                <div className="project-tags">{featured.features.map(feature => <span key={feature}>{feature}</span>)}</div>
                  <Link className="agency-link" href={`/?referencia=${featured.slug}#contacto`}>Quiero una solución similar <ArrowIcon /></Link>
              </div>
            </article>
          </SectionReveal>

          <div className="project-secondary-grid">
            {secondary.map((project, offset) => {
              const index = offset + 1;
              return (
                <SectionReveal key={project.title} delay={index * 90}>
                  <article className="project-secondary">
                    <ProjectGallery title={project.title} category={project.category} index={index} logo={project.logo} logoAlt={project.logoAlt} images={project.images} />
                    <div className="project-copy">
                      <span className="agency-eyebrow">{project.type}</span>
                      <h3>{project.title}</h3>
                      <p className="project-description">{project.description}</p>
                      <div className="project-story"><p><strong>El desafío</strong>{project.problem}</p><p><strong>La solución</strong>{project.solution}</p></div>
                      <div className="project-tags">{project.features.map(feature => <span key={feature}>{feature}</span>)}</div>
                      <Link className="agency-link" href={`/?referencia=${project.slug}#contacto`}>Quiero una solución similar <ArrowIcon /></Link>
                    </div>
                  </article>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
