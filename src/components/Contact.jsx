import { FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section className="section section--alt" id="contacto">
      <div className="container contact">
        <p className="section__eyebrow">Hablemos</p>
        <h2 className="section__title">Contacto</h2>
        <p className="contact__lead">
          Estoy abierta a nuevas oportunidades en ingeniería de datos y proyectos en la nube.
          Si querés conversar, escribime por correo o conectemos en LinkedIn.
        </p>

        <div className="contact__grid">
          <a className="contact-card" href={`mailto:${profile.email}`}>
            <span className="contact-card__icon contact-card__icon--mail">
              <FaEnvelope />
            </span>
            <div className="contact-card__body">
              <span className="contact-card__label">Email / Gmail</span>
              <span className="contact-card__value">{profile.email}</span>
            </div>
            <FaPaperPlane className="contact-card__arrow" aria-hidden="true" />
          </a>

          <a
            className="contact-card"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-card__icon contact-card__icon--in">
              <FaLinkedin />
            </span>
            <div className="contact-card__body">
              <span className="contact-card__label">LinkedIn</span>
              <span className="contact-card__value">{profile.linkedinLabel}</span>
            </div>
            <FaPaperPlane className="contact-card__arrow" aria-hidden="true" />
          </a>

          <div className="contact-card contact-card--static">
            <span className="contact-card__icon contact-card__icon--loc">
              <FaMapMarkerAlt />
            </span>
            <div className="contact-card__body">
              <span className="contact-card__label">Ubicación</span>
              <span className="contact-card__value">{profile.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
