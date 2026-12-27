import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate, FaLanguage } from "react-icons/fa";
import { profile } from "../data/profile";
import { revealProps } from "./revealProps";

export default function Education() {
  return (
    <motion.section {...revealProps} className="section" id="educacion">
      <div className="container">
        <p className="section__eyebrow">Formación</p>
        <h2 className="section__title">Educación y certificaciones</h2>

        <div className="edu__grid">
          <div className="edu__block">
            <h3 className="edu__heading">
              <span className="edu__heading-icon">
                <FaGraduationCap />
              </span>
              Educación
            </h3>
            <div className="edu__list">
              {profile.education.map((e) => (
                <div className="edu-card card" key={e.degree}>
                  <h4>{e.degree}</h4>
                  <p className="edu-card__place">{e.place}</p>
                  <p className="edu-card__period">{e.period}</p>
                </div>
              ))}
            </div>

            <h3 className="edu__heading edu__heading--mt">
              <span className="edu__heading-icon">
                <FaLanguage />
              </span>
              Idiomas
            </h3>
            <div className="lang__list">
              {profile.languages.map((l) => (
                <div className="lang" key={l.name}>
                  <span className="lang__name">{l.name}</span>
                  <span className="lang__level">{l.level}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="edu__block">
            <h3 className="edu__heading">
              <span className="edu__heading-icon">
                <FaCertificate />
              </span>
              Certificaciones y formación
            </h3>
            <ul className="cert__list">
              {profile.certifications.map((c) => (
                <li className="cert__item" key={c}>
                  <span className="cert__dot" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
