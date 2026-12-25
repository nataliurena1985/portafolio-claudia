import { Box, Step, StepLabel, Stepper, Typography } from "@mui/material";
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
                            "& .MuiStepIcon-root": { color: "rgba(154,140,255,0.35)" },
                            "& .MuiStepIcon-root.Mui-completed": { color: "#9a8cff" },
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
      </div>
    </section>
  );
}