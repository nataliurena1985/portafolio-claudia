import { useState, useEffect } from "react";
import { FaLinkedin, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";
import { AppBar, Toolbar, IconButton, Drawer, Box, Button, Tooltip } from "@mui/material";
import { profile } from "../data/profile";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#educacion", label: "Educación" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <AppBar
      position="fixed"
      elevation={scrolled ? 4 : 0}
      sx={{
        background: scrolled ? "rgba(8, 13, 30, 0.94)" : "rgba(7, 11, 24, 0.72)",
        backdropFilter: "saturate(160%) blur(16px)",
        borderBottom: "1px solid",
        borderColor: scrolled ? "rgba(90, 176, 255, 0.18)" : "transparent",
        transition: "all 220ms ease",
        boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.35)" : "none",
      }}
    >
      <Toolbar
        className="container"
        disableGutters
        sx={{
          minHeight: { xs: 72, md: 76 },
          width: "min(100% - 48px, 1120px)",
          mx: "auto",
          gap: 2,
        }}
      >
        <a className="navbar__brand" href="#inicio" onClick={(e) => go(e, "#inicio")}>
          <span className="brand-mark">CU</span>
          <span className="brand-name">Claudia Ureña</span>
        </a>

        <Box sx={{ flex: 1 }} />

        <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 0.5 }}>
          {links.map((l) => (
            <Button
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              sx={{
                color: "#d7e3f8",
                fontSize: "0.88rem",
                fontWeight: 500,
                px: 1.5,
                minWidth: "auto",
                "&:hover": { color: "#fff", background: "rgba(90,176,255,0.12)" },
              }}
            >
              {l.label}
            </Button>
          ))}
        </Box>

        <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 1, ml: 2, pl: 2, borderLeft: "1px solid rgba(140,175,255,0.2)" }}>
          <Tooltip title="LinkedIn">
            <IconButton
              component="a"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              sx={{ color: "#d6e3fb", border: "1px solid rgba(140,175,255,0.2)", background: "rgba(255,255,255,0.04)" }}
            >
              <FaLinkedin size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Enviar email">
            <IconButton
              component="a"
              href={`mailto:${profile.email}`}
              aria-label="Enviar email"
              sx={{ color: "#d6e3fb", border: "1px solid rgba(140,175,255,0.2)", background: "rgba(255,255,255,0.04)" }}
            >
              <FaEnvelope size={18} />
            </IconButton>
          </Tooltip>
        </Box>

        <IconButton
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
          aria-expanded={open}
          sx={{
            display: { xs: "inline-flex", lg: "none" },
            color: "#f0f4ff",
            border: "1px solid rgba(140,175,255,0.25)",
            background: "rgba(255,255,255,0.05)",
            ml: "auto",
          }}
        >
          {open ? <FaTimes size={18} /> : <FaBars size={18} />}
        </IconButton>
      </Toolbar>

      <Drawer
        anchor="top"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            mt: "76px",
            mx: 1.5,
            borderRadius: 3,
            background: "linear-gradient(180deg, #141e42 0%, #101833 100%)",
            border: "1px solid rgba(90, 176, 255, 0.2)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
          },
        }}
      >
        <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", gap: 0.5 }}>
          {links.map((l) => (
            <Button
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              sx={{
                justifyContent: "flex-start",
                color: "#e7eefb",
                py: 1.2,
                px: 1.5,
                fontSize: "0.95rem",
                "&:hover": { background: "rgba(90,176,255,0.1)" },
              }}
            >
              {l.label}
            </Button>
          ))}
          <Box sx={{ display: "flex", gap: 1, pt: 1.5, mt: 1, borderTop: "1px solid rgba(140,175,255,0.18)" }}>
            <IconButton component="a" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" sx={{ color: "#d6e3fb", border: "1px solid rgba(140,175,255,0.2)" }}>
              <FaLinkedin size={18} />
            </IconButton>
            <IconButton component="a" href={`mailto:${profile.email}`} aria-label="Email" sx={{ color: "#d6e3fb", border: "1px solid rgba(140,175,255,0.2)" }}>
              <FaEnvelope size={18} />
            </IconButton>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
}
