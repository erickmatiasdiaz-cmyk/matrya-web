"use client";

import { useState } from "react";
import Image from "next/image";
import ArrowIcon from "@/components/ArrowIcon";

export type ProjectGalleryImage = {
  src: string;
  alt: string;
  note: string;
};

type ProjectGalleryProps = {
  title: string;
  category: string;
  index: number;
  logo?: string;
  logoAlt?: string;
  images: ProjectGalleryImage[];
};

export default function ProjectGallery({
  title,
  category,
  index,
  logo,
  logoAlt,
  images,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];
  const hasMultipleImages = images.length > 1;

  function moveImage(direction: -1 | 1) {
    setActiveIndex((current) => (current + direction + images.length) % images.length);
  }

  return (
    <div className={`project-cover cover-${index}`}>
      <span className="project-counter">0{index + 1} / {category}</span>
      {logo ? (
        <div className="project-brand">
          <Image src={logo} alt={logoAlt ?? `Logo de ${title}`} width={140} height={54} className="project-logo" />
        </div>
      ) : (
        <div className="project-brand project-brand-text">{title}</div>
      )}

      <Image
        key={activeImage.src}
        src={activeImage.src}
        alt={activeImage.alt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 60vw"
        className="project-image object-contain object-center"
      />
      <span className="project-image-note">{activeImage.note}</span>

      {hasMultipleImages && (
        <div className="project-gallery-controls" role="group" aria-label={`Galería de ${title}`}>
          <button type="button" onClick={() => moveImage(-1)} aria-label={`Ver imagen anterior de ${title}`}>
            <span aria-hidden="true">‹</span>
          </button>
          <span className="project-gallery-position" aria-live="polite">{activeIndex + 1} / {images.length}</span>
          <button type="button" onClick={() => moveImage(1)} aria-label={`Ver imagen siguiente de ${title}`}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}

      <a className="project-expand" href={activeImage.src} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${activeImage.note.toLowerCase()} de ${title} en una nueva pestaña`}>
        Ver imagen grande <ArrowIcon />
      </a>
    </div>
  );
}
