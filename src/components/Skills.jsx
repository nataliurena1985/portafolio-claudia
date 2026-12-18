import {
  FaDatabase,
  FaCode,
  FaCloud,
  FaChartBar,
} from "react-icons/fa";
import { profile } from "../data/profile";

const icons = [FaDatabase, FaCode, FaCloud, FaChartBar];

export default function Skills() {
  return (
    <section className="section section--alt" id="habilidades">
      <div className="container">
        <p className="section__eyebrow">Stack</p>
        <h2 className="section__title">Competencias técnicas</h2>
        <div className="skills__grid">
          {profile.skills.map((group, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-card__head">
                  <span className="skill-card__icon">
                    <Icon />
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <ul className="skill-card__tags">
                  {group.items.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
