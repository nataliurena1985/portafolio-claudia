import { motion } from "framer-motion";
import TypewriterPkg from "react-simple-typewriter";
import { FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaChevronDown } from "react-icons/fa";
import { profile } from "../data/profile";
import fotoPerfil from "../assets/foto-curriculum.png";
import { revealProps } from "./revealProps";

const Typewriter = TypewriterPkg.Typewriter ?? TypewriterPkg.default ?? TypewriterPkg;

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
          <p className="hero__role">
            <Typewriter
              words={["Data Engineer", "Python Developer", "SQL Analyst"]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={45}
              delaySpeed={1400}
            />
          </p>
          <p className="hero__summary">{profile.summary}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <FaEnvelope aria-hidden="true" />
              <span>Escribime</span>
            </a>
            <a
              className="btn btn--outline"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a className="btn btn--ghost" href="#proyectos" onClick={(e) => scrollTo(e, "#proyectos")}>
              Ver proyectos
            </a>
          </div>

          <p className="hero__location">
            <FaMapMarkerAlt aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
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
