import { useState, useEffect } from "react";
import { FaLinkedin, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";
import { profile } from "../data/profile";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#educacion", label: "Educación" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner container">
        <a className="navbar__brand" href="#inicio" onClick={(e) => go(e, "#inicio")}>
          <span className="brand-mark">CU</span>
          <span className="brand-name">Claudia Ureña</span>
        </a>

        <button
          className={`navbar__toggle ${open ? "is-open" : ""}`}
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          type="button"
        >
          {open ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>

        <nav className={`navbar__nav ${open ? "is-open" : ""}`}>
          <ul className="navbar__links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => go(e, l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="navbar__social">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="icon-link"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Enviar email"
              className="icon-link"
              title="Gmail / Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
