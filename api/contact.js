import { createClient } from "@supabase/supabase-js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIPOS = new Set(["Oferta laboral", "Freelance", "Consultoría", "Charla", "Otra"]);
const MAX = { nombre: 120, email: 254, empresa: 160, stack: 200, disponibilidad: 120, presupuesto: 120, mensaje: 500 };

function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function looksLikePublishableKey(key) {
  if (!key) return false;
  if (key.startsWith("sb_publishable_")) return true;
  // Legacy Supabase JWT keys: decode payload to detect anon role.
  const parts = key.split(".");
  if (parts.length === 3) {
    try {
      const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
      if (payload && payload.role === "anon") return true;
    } catch {
      // ignore decode errors
    }
  }
  return false;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método no permitido." });
  }

  const supabaseUrl = (process.env.SUPABASE_URL || "").trim();
  const serviceKey = (
    process.env.SUPABASE_SERVICE_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_ROLE ||
    ""
  ).trim();

  if (!supabaseUrl || !serviceKey) {
    const missing = [];
    if (!supabaseUrl) missing.push("SUPABASE_URL");
    if (!serviceKey) missing.push("SUPABASE_SERVICE_KEY");
    console.error("Missing env vars:", missing.join(", "));
    return res.status(500).json({
      error: "Configuración del servidor incompleta.",
      missing,
    });
  }

  const keyKind = looksLikePublishableKey(serviceKey)
    ? "publishable"
    : serviceKey.startsWith("sb_secret_")
      ? "secret"
      : serviceKey.split(".").length === 3
        ? "jwt"
        : "unknown";

  if (keyKind === "publishable") {
    return res.status(500).json({
      error: "La key configurada en Vercel es la publishable/anon (pública). Tenés que usar la Secret key (service role) en SUPABASE_SERVICE_KEY.",
      keyKind,
    });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});

  const data = {
    nombre: clean(body.nombre, MAX.nombre),
    email: clean(body.email, MAX.email).toLowerCase(),
    empresa: clean(body.empresa, MAX.empresa) || null,
    tipo: clean(body.tipo, 40),
    stack: clean(body.stack, MAX.stack) || null,
    disponibilidad: clean(body.disponibilidad, MAX.disponibilidad) || null,
    presupuesto: clean(body.presupuesto, MAX.presupuesto) || null,
    mensaje: clean(body.mensaje, MAX.mensaje),
    origen: "portfolio",
    leido: false,
  };

  // Validación
  const errors = [];
  if (!data.nombre) errors.push("El nombre es obligatorio.");
  if (!data.email) errors.push("El email es obligatorio.");
  else if (!EMAIL_RE.test(data.email)) errors.push("El email no es válido.");
  if (!data.tipo) errors.push("El tipo de consulta es obligatorio.");
  else if (!TIPOS.has(data.tipo)) errors.push("El tipo de consulta no es válido.");
  if (!data.mensaje) errors.push("El mensaje es obligatorio.");
  else if (data.mensaje.length > MAX.mensaje) errors.push("El mensaje supera los 500 caracteres.");

  if (errors.length > 0) {
    return res.status(400).json({ error: errors[0], errors });
  }

  try {
    const supabase = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error } = await supabase.from("contactos").insert([data]);
    if (error) {
      console.error("Supabase insert error:", error);
      const detail = error.message || String(error);
      const hint =
        /permission denied/i.test(detail)
          ? " Revisá que SUPABASE_SERVICE_KEY sea la Secret key real (Settings > API > Secret keys), que la tabla 'contactos' exista en el mismo proyecto, y que hayas hecho Redeploy en Vercel después de cambiar la variable."
          : "";
      return res.status(500).json({
        error: "No se pudo guardar la solicitud. Intentá de nuevo.",
        detail: detail + hint,
        keyKind,
      });
    }

    return res.status(200).json({ ok: true, message: "Solicitud enviada correctamente." });
  } catch (err) {
    console.error("Contact API error:", err);
    return res.status(500).json({ error: "Error interno del servidor." });
  }
}
