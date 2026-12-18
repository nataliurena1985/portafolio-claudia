import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import { profile } from "../data/profile";

export default function Experience() {
  return (
    <section className="section" id="experiencia">
      <div className="container">
        <p className="section__eyebrow">Trayectoria</p>
        <h2 className="section__title">Experiencia profesional</h2>
        <div className="timeline">
          {profile.experience.map((job, idx) => (
            <article className="timeline__item" key={idx}>
              <div className="timeline__marker" aria-hidden="true">
                <span className="timeline__dot">
                  <FaBriefcase />
                </span>
                {idx < profile.experience.length - 1 && <span className="timeline__line" />}
              </div>
              <div className="timeline__content card">
                <div className="timeline__top">
                  <div>
                    <h3 className="timeline__role">{job.role}</h3>
                    <p className="timeline__company">{job.company}</p>
                  </div>
                  <div className="timeline__meta">
                    <span className="meta-pill">
                      <FaCalendarAlt aria-hidden="true" /> {job.period}
                    </span>
                    <span className="meta-pill meta-pill--muted">
                      <FaMapMarkerAlt aria-hidden="true" /> {job.location}
                    </span>
                  </div>
                </div>
                <ul className="timeline__bullets">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
