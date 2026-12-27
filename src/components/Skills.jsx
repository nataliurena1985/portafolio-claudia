import { motion } from "framer-motion";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  FaDatabase,
  FaCode,
  FaCloud,
  FaChartBar,
} from "react-icons/fa";
import { profile } from "../data/profile";
import { revealProps } from "./revealProps";

const icons = [FaDatabase, FaCode, FaCloud, FaChartBar];

const radarData = [
  { skill: "Python", value: 90 },
  { skill: "SQL", value: 85 },
  { skill: "ETL", value: 88 },
  { skill: "Azure", value: 70 },
  { skill: "Power BI", value: 80 },
  { skill: "Spark", value: 65 },
];

export default function Skills() {
  return (
    <motion.section {...revealProps} className="section section--alt" id="habilidades">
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

        <div className="skills__radar card">
          <div className="skills__radar-head">
            <h3>Nivel técnico</h3>
            <p>Perfil de competencias (escala 0–100)</p>
          </div>
          <div className="skills__radar-chart">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="72%">
                <PolarGrid stroke="rgba(170, 160, 255, 0.22)" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fill: "#d8d2f2", fontSize: 13, fontWeight: 600, fontFamily: "Inter, sans-serif" }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: "#9d96c4", fontSize: 11 }}
                  axisLine={false}
                  tickCount={5}
                />
                <Tooltip
                  contentStyle={{
                    background: "#1a1740",
                    border: "1px solid rgba(154, 140, 255, 0.35)",
                    borderRadius: 12,
                    color: "#f8f7ff",
                    fontFamily: "Inter, sans-serif",
                  }}
                  labelStyle={{ color: "#c2b7ff", fontWeight: 700 }}
                  itemStyle={{ color: "#5ee6c5" }}
                />
                <Radar
                  name="Nivel"
                  dataKey="value"
                  stroke="#5ee6c5"
                  strokeWidth={2.5}
                  fill="#9a8cff"
                  fillOpacity={0.35}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
