import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import TimelineDot from "@mui/lab/TimelineDot";
import { Box, Skeleton, Typography } from "@mui/material";
import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import { profile } from "../data/profile";
import { revealProps } from "./revealProps";

export default function Experience() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.section {...revealProps} className="section" id="experiencia">
      <div className="container">
        <p className="section__eyebrow">Trayectoria</p>
        <h2 className="section__title">Experiencia profesional</h2>

        {loading ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            {[1, 2, 3].map((n) => (
              <Box key={n} sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                <Skeleton variant="circular" width={46} height={46} />
                <Box sx={{ flex: 1 }}>
                  <Skeleton variant="text" width="45%" height={34} />
                  <Skeleton variant="text" width="30%" height={26} />
                  <Skeleton variant="rounded" height={90} sx={{ mt: 1, borderRadius: 2 }} />
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
          <Timeline
            position="alternate"
            sx={{
              p: 0,
              m: 0,
              [`& .MuiTimelineItem-root:before`]: { flex: { xs: 0, md: 1 }, padding: { xs: 0, md: "6px 16px" } },
            }}
          >
            {profile.experience.map((job, idx) => (
              <TimelineItem key={idx}>
                <TimelineOppositeContent
                  sx={{ m: "auto 0", display: { xs: "none", md: "block" } }}
                  variant="body2"
                >
                  <Typography sx={{ color: "#d8d2f2", fontWeight: 600, fontSize: "0.9rem" }}>
                    {job.period}
                  </Typography>
                  <Typography sx={{ color: "#b8b2d8", fontSize: "0.82rem" }}>
                    {job.location}
                  </Typography>
                </TimelineOppositeContent>

                <TimelineSeparator>
                  <TimelineConnector sx={{ bgcolor: "rgba(154,140,255,0.28)" }} />
                  <TimelineDot
                    color="primary"
                    sx={{
                      boxShadow: "0 0 0 6px rgba(154,140,255,0.12), 0 0 18px rgba(154,140,255,0.55)",
                      p: 1.2,
                      animation: "pulseDot 2.4s ease-in-out infinite",
                    }}
                  >
                    <FaBriefcase size={14} />
                  </TimelineDot>
                  <TimelineConnector sx={{ bgcolor: idx === profile.experience.length - 1 ? "transparent" : "rgba(154,140,255,0.28)" }} />
                </TimelineSeparator>

                <TimelineContent sx={{ py: "12px", px: { xs: 1, md: 2 } }}>
                  <div className="timeline__content card" style={{ marginBottom: 12 }}>
                    <div className="timeline__top">
                      <div>
                        <h3 className="timeline__role">{job.role}</h3>
                        <p className="timeline__company">{job.company}</p>
                      </div>
                      <div className="timeline__meta" style={{ display: "flex" }}>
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
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        )}
      </div>
    </motion.section>
  );
}
