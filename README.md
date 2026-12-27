# Portafolio - Claudia Ureña

<img src="src/assets/foto-curriculum.png" alt="Foto de Claudia Ureña" width="180" />

Portafolio personal desarrollado con React + Vite para presentar mi perfil como **Data Engineer | Python | SQL | Azure | Big Data**.

Incluye secciones de presentación, habilidades, experiencia, proyectos, educación y un formulario de contacto conectado a Supabase mediante una API serverless en Vercel.

## Demo / Deploy

- Repositorio: https://github.com/nataliurena1985/portafolio-claudia
- Producción: https://portafolio-claudia-git-main-nataliurena1985s-projects.vercel.app/

## Tecnologías usadas

- **React 19 + Vite**: base del frontend.
- **JavaScript (ES Modules)**.
- **CSS** personalizado (tema oscuro, responsive, animaciones/estilos propios).
- **MUI (Material UI)** (`@mui/material`, `@mui/lab`, `@emotion/react`, `@emotion/styled`): componentes puntuales para mejorar la UI (`Timeline`, `Stepper`, `Skeleton`, `Alert` + `Snackbar`).
- **react-spinners**: loader de carga inicial (`ClipLoader`, importado como export nombrado desde `react-spinners`).
- **react-icons**: iconos (LinkedIn, Email/Gmail, ubicación, etc.).
- **framer-motion**: animaciones `fade-in-up` al hacer scroll (`whileInView`) en todas las secciones.
- **react-countup**: métricas animadas del proyecto (`2,285,582 filas · 21 checks OK · 5 tablas · 4 canales · 4 continentes`).
- **recharts**: gráfico RADAR de skills técnicas (Python 90, SQL 85, ETL 88, Azure 70, Power BI 80, Spark 65) con colores del tema oscuro.
- **react-simple-typewriter**: efecto de tipeo en el hero (`Data Engineer`, `Python Developer`, `SQL Analyst`).
- **react-github-calendar**: mapa de contribuciones de GitHub (`@nataliurena1985`) en modo dark, en la sección Proyectos.
- **Tipografía**: **Inter** (títulos 700, subtítulos 600, body 400) y **JetBrains Mono 500** para skills/tags (cargadas en `index.html`).
- **Supabase** (`@supabase/supabase-js`) + API Vercel: guardado de solicitudes del formulario en la tabla `contactos`.

## Funcionalidades implementadas

- Navbar fija con navegación por secciones (scroll suave) y menú mobile.
- Hero con foto de perfil (`src/assets/foto-curriculum.png`), efecto de tipeo con roles y CTAs de contacto; todas las secciones aparecen con animación `fade-in-up` al hacer scroll (`framer-motion`).
- Secciones: Sobre mí, Habilidades, Experiencia, Proyectos, Educación y Contacto.
- **Habilidades**: tarjetas del stack + gráfico RADAR (`recharts`) de competencias técnicas.
- **Experiencia**: `@mui/lab` `Timeline` vertical alternado con puntos animados (color primary) y `Skeleton` durante la carga.
- **Proyectos**: tarjetas con el detalle completo de cada proyecto; en **Segmentación de Clientes – Wide World Importers**, métricas animadas (`react-countup`) y `Stepper` con el pipeline `Extract → Transform → Validate → Load → Dashboard`; al final, mapa de contribuciones de GitHub (`react-github-calendar`).
- Formulario de contacto con validación, estados de carga/éxito/error, feedback con `Alert` + `Snackbar` y guardado en Supabase.
- Loader inicial con `react-spinners` (`ClipLoader`).
- Diseño responsive y paleta violeta + menta.

## Hooks de React usados

- **`useState`**
  - `src/App.jsx`: controla el estado `loading` para mostrar el loader inicial.
  - `src/components/Experience.jsx`: controla el estado `loading` del `Skeleton`.
  - `src/components/Contact.jsx`: maneja estado del formulario, estado de envío (`idle/loading/success/error`), mensajes y snackbar.
  - `src/components/Navbar.jsx`: maneja apertura/cierre del menú mobile y estado de scroll.
- **`useEffect`**
  - `src/App.jsx`: temporizador para ocultar el loader inicial al montar la app (con cleanup del `setTimeout`).
  - `src/components/Experience.jsx`: temporizador para finalizar el loading state (con cleanup).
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
    revealProps.js            # Props compartidas de animación whileInView
  data/
    profile.js               # Datos del portfolio (perfil, experiencia, proyectos, etc.)
  App.jsx                    # ThemeProvider + CssBaseline + loader (useState/useEffect)
  App.css
  index.css                  # Variables de color y tipografía
  main.jsx                   # Arranque de React
  theme.js                   # Tema MUI oscuro (Inter / paleta violeta + menta)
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
- Integración de MUI (`Timeline`, `Stepper`, `Skeleton`, `Alert` + `Snackbar`) y tema oscuro acorde a la nueva paleta.
- Integración de `react-spinners` para loader inicial (export nombrado para compatibilidad con Vite).
- Tipografía Inter + JetBrains Mono.
- Uso de hooks `useState` y `useEffect` en la UI.
- Animaciones de scroll (`framer-motion`), métricas animadas (`react-countup`), gráfico RADAR (`recharts`), tipeo en el hero (`react-simple-typewriter`) y calendario de contribuciones (`react-github-calendar`).
