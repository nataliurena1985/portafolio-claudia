import { motion } from "framer-motion";
import { FaUserGraduate, FaCloud, FaChartLine } from "react-icons/fa";
import { profile } from "../data/profile";
import { revealProps } from "./revealProps";

const highlights = [
  {
    icon: FaCloud,
    title: "Data & Cloud",
    text: "Pipelines ETL/ELT, Data Lake y Data Warehouse sobre Azure y Databricks.",
  },
  {
    icon: FaChartLine,
    title: "Análisis & BI",
    text: "Modelado de datos y dashboards en Power BI para decisiones basadas en datos.",
  },
  {
    icon: FaUserGraduate,
    title: "Base sólida",
    text: "Ingeniera Electrónica (UTN) con experiencia en software y sistemas embebidos.",
  },
];

export default function About() {
  return (
    <motion.section {...revealProps} className="section" id="sobre-mi">
      <div className="container">
        <p className="section__eyebrow">Perfil</p>
        <h2 className="section__title">Sobre mí</h2>
        <div className="about__grid">
          <div className="about__text">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="about__cards">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div className="about-card" key={h.title}>
                  <div className="about-card__icon">
                    <Icon />
                  </div>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
