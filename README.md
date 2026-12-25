# Portafolio - Claudia Ureña

Portafolio personal desarrollado con React + Vite para presentar mi perfil como **Data Engineer | Python | SQL | Azure | Big Data**.

Incluye secciones de presentación, habilidades, experiencia, proyectos, educación y un formulario de contacto conectado a Supabase mediante una API serverless en Vercel.

## Demo / Deploy

- Repositorio: https://github.com/nataliurena1985/portafolio-claudia
- Producción: (configurar en Vercel importando este repo)

## Tecnologías usadas

- **React 19 + Vite**: base del frontend.
- **JavaScript (ES Modules)**.
- **CSS** personalizado (tema oscuro, responsive, animaciones/estilos propios).
- **MUI (Material UI)** (`@mui/material`, `@emotion/react`, `@emotion/styled`): usado para mejorar la UI (navbar con `AppBar`/`Drawer`/`Button`/`Tooltip` y feedback del formulario con `Alert`/`Snackbar`).
- **react-spinners**: loader de carga inicial (`ClipLoader`).
- **react-icons**: iconos (LinkedIn, Email/Gmail, ubicación, etc.).
- **Supabase** (`@supabase/supabase-js`) + API Vercel: guardado de solicitudes del formulario en la tabla `contactos`.

## Funcionalidades implementadas

- Navbar fija con navegación por secciones (scroll suave) y menú mobile (Drawer MUI).
- Hero con foto de perfil (`src/assets/foto-curriculum.png`) y CTAs de contacto.
- Secciones: Sobre mí, Habilidades, Experiencia, Proyectos, Educación y Contacto.
- Formulario de contacto con validación, estados de carga/éxito/error y guardado en Supabase.
- Loader inicial con `react-spinners`.
- Diseño responsive.

## Hooks de React usados

- **`useState`**
  - `src/App.jsx`: controla el estado `loading` para mostrar el loader inicial.
  - `src/components/Contact.jsx`: maneja estado del formulario, estado de envío (`idle/loading/success/error`), mensajes y snackbar.
  - `src/components/Navbar.jsx`: maneja apertura/cierre del menú mobile y estado de scroll.
- **`useEffect`**
  - `src/App.jsx`: temporizador para ocultar el loader inicial al montar la app (con cleanup del `setTimeout`).
  - `src/components/Navbar.jsx`: escucha el evento `scroll` para cambiar el estilo del navbar (con cleanup del listener).

## Estructura del proyecto

```text
api/
  contact.js                 # API serverless (Vercel) para guardar contactos en Supabase
src/
  assets/
    foto-curriculum.png      # Foto de perfil usada en el hero
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Education.jsx
    Contact.jsx
    Footer.jsx
  data/
    profile.js               # Datos del portfolio (perfil, experiencia, proyectos, etc.)
  App.jsx                    # Composición principal + loader (useState/useEffect)
  App.css
  index.css
  main.jsx                   # ThemeProvider + CssBaseline (MUI)
  theme.js                   # Tema MUI oscuro
supabase/
  contactos.sql              # SQL para crear la tabla de contactos
```

## Requisitos

- Node.js 18+ (recomendado)
- npm

## Instalación y ejecución local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```

## Configuración de Supabase + Formulario de contacto

### 1) Crear tabla en Supabase

Ejecutar el SQL de `supabase/contactos.sql` en el **SQL Editor** del proyecto Supabase.

### 2) Variables de entorno (Vercel / local)

Configurar estas variables (en Vercel: Project Settings > Environment Variables):

```env
SUPABASE_URL=https://<tu-proyecto>.supabase.co
SUPABASE_SERVICE_KEY=<tu_secret_key_o_service_role_key>
```

Notas:
- Usar la **Secret key** / `service_role` (servidor), **no** la Publishable/anon.
- No usar prefijo `VITE_` para la service key.
- Después de cambiar variables en Vercel, hacer **Redeploy**.

### 3) Probar API localmente

Para probar el formulario con la ruta `/api/contact` en local:

```bash
npx vercel dev
```

## Scripts disponibles

- `npm run dev`: inicia entorno de desarrollo (Vite)
- `npm run build`: genera build de producción
- `npm run preview`: previsualiza el build
- `npm run lint`: ejecuta ESLint

## Mejoras recientes (resumen)

- Reestructuración del portfolio en componentes por secciones.
- Integración de contenido del CV en `src/data/profile.js`.
- Mejora visual del diseño (tema oscuro, contraste, estilos).
- Integración de formulario de contacto con Supabase + API en Vercel.
- Incorporación de foto de perfil en el hero.
- Integración de MUI para mejorar navegación y feedback visual.
- Integración de `react-spinners` para loader inicial.
- Uso de hooks `useState` y `useEffect` en la UI.
