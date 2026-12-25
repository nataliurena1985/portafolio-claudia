import { useState } from "react";
import { FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import { Alert, Snackbar } from "@mui/material";
import { profile } from "../data/profile";

const INITIAL = {
  nombre: "",
  email: "",
  empresa: "",
  tipo: "",
  stack: "",
  disponibilidad: "",
  presupuesto: "",
  mensaje: "",
};

const TIPOS = ["Oferta laboral", "Freelance", "Consultoría", "Charla", "Otra"];
const MAX_MENSAJE = 500;

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");
  const [snack, setSnack] = useState({ open: false, severity: "success", message: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "mensaje" ? value.slice(0, MAX_MENSAJE) : value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const msg = data.error || `No se pudo enviar la solicitud (HTTP ${res.status}).`;
        const detail = data.detail ? ` (${data.detail})` : "";
        throw new Error(msg + detail);
      }

      const okMsg = "¡Gracias! Tu solicitud fue enviada. Te responderé pronto.";
      setStatus("success");
      setFeedback(okMsg);
      setSnack({ open: true, severity: "success", message: okMsg });
      setForm(INITIAL);
    } catch (err) {
      const errMsg = err.message || "Ocurrió un error al enviar. Intentá nuevamente.";
      setStatus("error");
      setFeedback(errMsg);
      setSnack({ open: true, severity: "error", message: errMsg });
    }
  };

  return (
    <section className="section section--alt" id="contacto">
      <div className="container contact">
        <p className="section__eyebrow">Hablemos</p>
        <h2 className="section__title">Contacto</h2>
        <p className="contact__lead">
          Estoy abierta a nuevas oportunidades en ingeniería de datos y proyectos en la nube.
          Completá el formulario o escribime directamente por LinkedIn / email.
        </p>

        <div className="contact-layout">
          <form className="contact-form card" onSubmit={onSubmit} noValidate>
            <div className="form-grid">
              <label className="field">
                <span className="field__label">Nombre *</span>
                <input
                  className="field__input"
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={onChange}
                  placeholder="Tu nombre"
                  autoComplete="name"
                  required
                  maxLength={120}
                />
              </label>

              <label className="field">
                <span className="field__label">Email *</span>
                <input
                  className="field__input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="tu@email.com"
                  autoComplete="email"
                  required
                  maxLength={254}
                />
              </label>

              <label className="field">
                <span className="field__label">Empresa</span>
                <input
                  className="field__input"
                  type="text"
                  name="empresa"
                  value={form.empresa}
                  onChange={onChange}
                  placeholder="Nombre de la empresa (opcional)"
                  autoComplete="organization"
                  maxLength={160}
                />
              </label>

              <label className="field">
                <span className="field__label">Tipo de consulta *</span>
                <select
                  className="field__input field__input--select"
                  name="tipo"
                  value={form.tipo}
                  onChange={onChange}
                  required
                >
                  <option value="">Seleccioná una opción</option>
                  {TIPOS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field__label">Stack / Tecnologías</span>
                <input
                  className="field__input"
                  type="text"
                  name="stack"
                  value={form.stack}
                  onChange={onChange}
                  placeholder="Ej: Python, Azure, Databricks"
                  maxLength={200}
                />
              </label>

              <label className="field">
                <span className="field__label">Disponibilidad</span>
                <input
                  className="field__input"
                  type="text"
                  name="disponibilidad"
                  value={form.disponibilidad}
                  onChange={onChange}
                  placeholder="Ej: Full-time, part-time, por proyecto"
                  maxLength={120}
                />
              </label>

              <label className="field field--full">
                <span className="field__label">Presupuesto</span>
                <input
                  className="field__input"
                  type="text"
                  name="presupuesto"
                  value={form.presupuesto}
                  onChange={onChange}
                  placeholder="Ej: A convenir / rango estimado (opcional)"
                  maxLength={120}
                />
              </label>

              <label className="field field--full">
                <div className="field__label-row">
                  <span className="field__label">Mensaje *</span>
                  <span className={`field__counter ${form.mensaje.length >= MAX_MENSAJE ? "is-limit" : ""}`}>
                    {form.mensaje.length}/{MAX_MENSAJE}
                  </span>
                </div>
                <textarea
                  className="field__input field__input--textarea"
                  name="mensaje"
                  value={form.mensaje}
                  onChange={onChange}
                  placeholder="Contame sobre la propuesta, el proyecto o la consulta..."
                  required
                  maxLength={MAX_MENSAJE}
                  rows={5}
                />
              </label>
            </div>

            {feedback && (
              <Alert
                severity={status === "success" ? "success" : "error"}
                variant="outlined"
                sx={{
                  mt: 2.25,
                  borderRadius: 2,
                  alignItems: "flex-start",
                  backgroundColor: status === "success" ? "rgba(52, 199, 127, 0.08)" : "rgba(255, 107, 107, 0.08)",
                }}
              >
                {feedback}
              </Alert>
            )}

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn--primary form-submit"
                disabled={status === "loading"}
              >
                <span>{status === "loading" ? "Enviando..." : "Enviar solicitud →"}</span>
                {status !== "loading" && <FaPaperPlane aria-hidden="true" />}
              </button>
              <p className="form-privacy">
                <span className="form-privacy__lock" aria-hidden="true">🔒</span>
                Tus datos se usan solo para responder tu consulta. No comparto tu información con terceros.
              </p>
            </div>
          </form>

          <div className="contact-side">
            <a className="contact-card" href={`mailto:${profile.email}`}>
              <span className="contact-card__icon contact-card__icon--mail">
                <FaEnvelope />
              </span>
              <div className="contact-card__body">
                <span className="contact-card__label">Email / Gmail</span>
                <span className="contact-card__value">{profile.email}</span>
              </div>
              <FaPaperPlane className="contact-card__arrow" aria-hidden="true" />
            </a>

            <a
              className="contact-card"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-card__icon contact-card__icon--in">
                <FaLinkedin />
              </span>
              <div className="contact-card__body">
                <span className="contact-card__label">LinkedIn</span>
                <span className="contact-card__value">{profile.linkedinLabel}</span>
              </div>
              <FaPaperPlane className="contact-card__arrow" aria-hidden="true" />
            </a>

            <div className="contact-card contact-card--static">
              <span className="contact-card__icon contact-card__icon--loc">
                <FaMapMarkerAlt />
              </span>
              <div className="contact-card__body">
                <span className="contact-card__label">Ubicación</span>
                <span className="contact-card__value">{profile.location}</span>
              </div>
            </div>

            <div className="contact-note card">
              <p className="contact-note__title">¿Qué puedo aportar?</p>
              <ul className="contact-note__list">
                <li>Pipelines ETL/ELT y modelado de datos</li>
                <li>Soluciones en Azure / Databricks</li>
                <li>Dashboards y análisis con Power BI</li>
                <li>Automatización y APIs con Python</li>
              </ul>
            </div>
          </div>
        </div>

        <Snackbar
          open={snack.open}
          autoHideDuration={5000}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setSnack((s) => ({ ...s, open: false }))}
            severity={snack.severity}
            variant="filled"
            sx={{ width: "100%", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}
          >
            {snack.message}
          </Alert>
        </Snackbar>
      </div>
    </section>
  );
}
