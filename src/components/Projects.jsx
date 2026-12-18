import { FaFolderOpen } from "react-icons/fa";
import { profile } from "../data/profile";

export default function Projects() {
  return (
    <section className="section section--alt" id="proyectos">
      <div className="container">
        <p className="section__eyebrow">Trabajo</p>
        <h2 className="section__title">Proyectos personales</h2>
        <div className="projects__grid">
          {profile.projects.map((p) => (
            <article className="project-card card" key={p.title}>
              <div className="project-card__top">
                <span className="project-card__icon">
                  <FaFolderOpen />
                </span>
                <h3 className="project-card__title">{p.title}</h3>
              </div>
              <p className="project-card__desc">{p.description}</p>
              <ul className="project-card__bullets">
                {p.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="project-card__tags">
                {p.tags.map((t) => (
                  <span className="tag tag--soft" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
