import { motion } from "framer-motion";
import CountUpPkg from "react-countup";
import { GitHubCalendar } from "react-github-calendar";
import "react-github-calendar/tooltips.css";
import { Box, Step, StepLabel, Stepper, Typography } from "@mui/material";
import { FaFolderOpen, FaGithub, FaCode, FaExternalLinkAlt } from "react-icons/fa";
import { profile } from "../data/profile";
import { revealProps } from "./revealProps";

const CountUp = CountUpPkg.default ?? CountUpPkg;

export default function Projects() {
  return (
    <motion.section {...revealProps} className="section section--alt" id="proyectos">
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

              {p.metrics && (
                <div className="project-metrics">
                  {p.metrics.map((m) => (
                    <div className="project-metric" key={m.label}>
                      <strong>
                        <CountUp end={m.value} separator={m.separator || ""} duration={2.2} />
                        {m.separator ? "" : ""}
                      </strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {p.pipeline && (
                <Box sx={{ mb: 2.5, mt: 0.5 }}>
                  <Typography sx={{ color: "#f3f1ff", fontWeight: 600, mb: 1.5, fontFamily: "Inter, sans-serif" }}>
                    Pipeline ETL
                  </Typography>
                  <Stepper alternativeLabel activeStep={p.pipeline.length - 1}>
                    {p.pipeline.map((label) => (
                      <Step key={label} completed>
                        <StepLabel
                          sx={{
                            "& .MuiStepLabel-label": { color: "#d8d2f2", fontFamily: "Inter, sans-serif", fontWeight: 500 },
                            "& .MuiStepLabel-label.Mui-completed": { color: "#efeaff" },
                            "& .MuiStepIcon-root": { color: "rgba(155,140,255,0.35)" },
                            "& .MuiStepIcon-root.Mui-completed": { color: "#9b8cff" },
                            "& .MuiStepIcon-text": { fill: "#120f26", fontWeight: 700 },
                          }}
                        >
                          {label}
                        </StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                </Box>
              )}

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

        <div className="github-card card">
          <h3 className="github-card__title">Proyectos en GitHub</h3>
          <p className="github-card__subtitle">@nataliurena1985 · repositorios y actividad pública</p>

          <a
            className="github-repo"
            href="https://github.com/nataliurena1985/sales-data-engineering"
            target="_blank"
            rel="noreferrer"
          >
            <span className="github-repo__icon">
              <FaGithub aria-hidden="true" />
            </span>
            <span className="github-repo__body">
              <span className="github-repo__name">Sales Data Engineering</span>
              <span className="github-repo__desc">
                nataliurena1985/sales-data-engineering
              </span>
              <span className="github-repo__meta">
                <FaCode aria-hidden="true" /> Python · Data Engineering
              </span>
            </span>
            <FaExternalLinkAlt className="github-repo__arrow" aria-hidden="true" />
          </a>

          <p className="github-card__calendar-label">Contribuciones</p>
          <div className="github-card__calendar">
            <GitHubCalendar username="nataliurena1985" colorScheme="dark" blockSize={11} blockMargin={4} fontSize={12} />
          </div>
        </div>
      </div>
    </motion.section>
  );
}