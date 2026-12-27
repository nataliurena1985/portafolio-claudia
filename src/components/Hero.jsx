import { motion } from "framer-motion";
import { FaDownload, FaEnvelope, FaMapMarkerAlt, FaChevronDown } from "react-icons/fa";
import { profile } from "../data/profile";
import fotoPerfil from "../assets/foto-curriculum.png";
import { revealProps } from "./revealProps";

export default function Hero() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.section {...revealProps} className="hero" id="inicio">
      <div className="hero__bg" aria-hidden="true">
        <span className="orb orb--1" />
        <span className="orb orb--2" />
        <span className="grid-overlay" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="eyebrow-line" />
            Hola, soy
          </p>
          <h1 className="hero__title">
            Claudia <span className="accent">Ureña</span>
          </h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__summary">{profile.summary}</p>

          <div className="hero__actions">
            <a
              className="btn btn--primary"
              href="/CV_Claudia_Urena.pdf"
              download="CV_Claudia_Urena.pdf"
            >
              <FaDownload aria-hidden="true" />
              <span>Descargar CV</span>
            </a>
            <a
              className="btn btn--outline"
              href="#contacto"
              onClick={(e) => scrollTo(e, "#contacto")}
            >
              <FaEnvelope aria-hidden="true" />
              <span>Contactarme</span>
            </a>
          </div>

          <a
            className="hero__location"
            href={profile.maps}
            target="_blank"
            rel="noreferrer"
            title="Ver en Google Maps"
          >
            <FaMapMarkerAlt aria-hidden="true" />
            <span>{profile.location}</span>
          </a>
        </div>

        <div className="hero__photo-wrap">
          <div className="hero__photo-ring">
            <img
              src={fotoPerfil}
              alt="Foto de Claudia Ureña"
              className="hero__photo"
              width="360"
              height="360"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero__photo-badge">
            <span className="hero__photo-badge-dot" aria-hidden="true" />
            Disponible para proyectos
          </div>
        </div>
      </div>

      <a
        className="hero__scroll"
        href="#sobre-mi"
        onClick={(e) => scrollTo(e, "#sobre-mi")}
        aria-label="Bajar a la siguiente sección"
      >
        <FaChevronDown />
      </a>
    </motion.section>
  );
}
