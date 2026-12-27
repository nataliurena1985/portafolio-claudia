# Portafolio - Claudia Ureña

<img src="src/assets/foto-curriculum.png" alt="Foto de Claudia Ureña" width="180" />

Portafolio personal desarrollado con **React + Vite** para presentar mi perfil como **Data Engineer | Python | SQL | Azure | Big Data**, a partir de la información de mi CV.

Incluye presentación, habilidades, experiencia laboral, 5 proyectos personales completos, educación/certificaciones y un formulario de contacto conectado a **Supabase** mediante una API serverless de **Vercel**.

## Demo / Deploy

- Repositorio: https://github.com/nataliurena1985/portafolio-claudia
- Producción (Vercel): https://portafolio-claudia-git-main-nataliurena1985s-projects.vercel.app/

---

## Tecnologías y librerías usadas (y para qué sirve cada una)

| Tecnología / librería | Para qué se usa en este proyecto |
| --- | --- |
| **React 19** | Base de la interfaz: componentes por sección, estado y efectos. |
| **Vite 8** | Servidor de desarrollo y generación del build de producción (ES Modules). |
| **CSS personalizado** | Tema oscuro, layout responsive, gradientes, orbes del hero, tarjetas y animaciones propias (`pulseDot`). |
| **MUI (`@mui/material`, `@mui/lab`, `@emotion/react`, `@emotion/styled`)** | Componentes puntuales de UI y sistema de tema oscuro (ver detalle más abajo). |
| **react-icons** | Iconos vectoriales: LinkedIn, Email/Gmail, ubicación (Google Maps), descarga de CV, GitHub, código, enlace externo, carpetas, maletín y menú mobile (`FaLinkedin`, `FaEnvelope`, `FaMapMarkerAlt`, `FaDownload`, `FaGithub`, `FaCode`, `FaExternalLinkAlt`, `FaFolderOpen`, `FaBars`, `FaTimes`, ...). |
| **framer-motion** | Animaciones `fade-in-up` al hacer scroll en **todas** las secciones y el footer, usando `whileInView` con `viewport: { once: true }`. |
| **react-countup** | Contador animado de las métricas del proyecto ETL: `2,285,582 filas · 21 checks OK · 5 tablas · 4 canales · 4 continentes`. |
| **recharts** | Gráfico **RADAR** de competencias técnicas (Python 90, SQL 85, ETL 88, Azure 70, Power BI 80, Spark 65) con colores del tema oscuro. |
| **react-github-calendar** | Mapa de contribuciones de GitHub del usuario `@nataliurena1985` (`colorScheme="dark"`), con tooltips, en la sección Proyectos. |
| **react-spinners** | Loader inicial (`ClipLoader`) mientras monta la aplicación. Se importa como export nombrado `import { ClipLoader } from "react-spinners"` para compatibilidad con Vite. |
| **@supabase/supabase-js** | Cliente usado **solo en el servidor** (`api/contact.js`) para insertar los mensajes en la tabla `contactos`. |
| **Google Fonts** | **Inter** (títulos 700, subtítulos 600, body 400) y **JetBrains Mono 500** para tags/skills, cargadas en `index.html`. |

### Componentes de MUI utilizados y su función

- `ThemeProvider` + `createTheme` (`src/theme.js`): tema oscuro centralizado, paleta violeta `#9b8cff` (primary) + lila `#c4b5fd` (secondary/success) sobre azul noche `#0a1024`, tipografía Inter y estilos base de `MuiButton`, `MuiPaper` y `MuiAlert`.
- `CssBaseline`: normaliza estilos base del navegador acordes al tema oscuro.
- `Timeline`, `TimelineItem`, `TimelineOppositeContent`, `TimelineSeparator`, `TimelineConnector`, `TimelineDot`, `TimelineContent` (`@mui/lab`): línea de tiempo **vertical alternada** de la experiencia laboral, con puntos `primary` pulsantes (`pulseDot`) y fechas a ambos lados.
- `Skeleton`: placeholders de carga en Experiencia mientras se inicializa la sección (500 ms).
- `Stepper`, `Step`, `StepLabel`: pipeline ETL `Extract → Transform → Validate → Load → Dashboard` dentro del proyecto *Segmentación de Clientes – Wide World Importers*.
- `Alert` + `Snackbar`: feedback de éxito/error del formulario de contacto, tanto inline en el form como notificación flotante.
- `Box`, `Typography`: contenedores y texto con estilos del tema para el Stepper y los skeletons.

### Componentes de Recharts utilizados y su función

- `ResponsiveContainer`: hace que el RADAR se adapte al ancho disponible.
- `RadarChart`: gráfico de ejes radiales con los 6 ejes de habilidades.
- `PolarGrid` y `PolarAngleAxis`: grilla y etiquetas de cada skill.
- `PolarRadiusAxis`: escala 0–100 del nivel.
- `Radar`: área rellena en violeta con borde lila.
- `Tooltip`: detalle al pasar el cursor sobre cada eje.

---

## Identidad visual, paleta y jerarquía tipográfica

- **Fondo azul noche**: `#0a1024` (secciones alternas `#0f1833`, superficies `#141e3d` / `#1b2850`).
- **Paleta**: violeta `#9b8cff`, lila `#c4b5fd`, azul acero `#6c84dc` y blanco `#f7f8ff`; texto secundario `#ccd3ea`. Se descartaron los colores muy brillantes (menta, coral) y los glows excesivos para lograr una estética tecnológica, elegante y ejecutiva.
- **Degradados sutiles**: orbes y fondo radiales de baja opacidad, divisor degradado entre secciones (`1px`) y `120px` de padding vertical (adaptado a `88px` en tablets y `72px` en celulares).
- **Tipografía Inter** (JetBrains Mono 500 para tags/skills), con escala responsive:

| Elemento | Escritorio | Tablet (≤900 px) | Mobile (≤600 px) |
| --- | --- | --- | --- |
| Nombre principal (`h1`, 700) | 64 px | ≤52 px | 36–44 px |
| Rol profesional | 26 px (600) | 18–22 px | 18 px |
| Títulos de sección (`h2`, 700) | 36 px | 32 px | 28 px |
| Subtítulos (`h3`/`h4`, 600) | 22 px | 20 px | 18 px |
| Texto descriptivo | 17 px | 17 px | 16 px |
| Navbar y botones | 15 px | 15 px | 15 px |
| Etiquetas y tecnologías | 14 px | 14 px | 14 px |

- **Animaciones suaves**: `fade-in-up` con `framer-motion` (`whileInView`, `once: true`, duración `0.65 s`) y transiciones CSS de `260 ms`; sin efectos de tipeo ni brillos que distraigan.

---

## Componentes del proyecto (archivo por archivo)

### `src/App.jsx`
Punto de entrada de la app. Envuelve todo con `ThemeProvider` + `CssBaseline`, muestra el loader `ClipLoader` (color violeta `#9b8cff`) con `useState`/`useEffect` (700 ms) y luego renderiza el layout: `Navbar`, `main` con todas las secciones y `Footer`.

### `src/components/Navbar.jsx`
Barra fija con logo «CU», enlaces a las 7 secciones (`#inicio`, `#sobre-mi`, `#habilidades`, `#experiencia`, `#proyectos`, `#educacion`, `#contacto`) con scroll suave, iconos de **LinkedIn** y **Gmail/Email**, menú hamburguesa para mobile (`useState`) y cambio de estilo al hacer scroll (`useEffect` + listener con cleanup).

### `src/components/Hero.jsx`
Presentación que arranca directamente con el nombre **Claudia Ureña** (sin saludo «Hola, soy»), rol fijo (`profile.role`), resumen, botones **Descargar CV** (`/CV_Claudia_Urena.pdf`) y **Contactarme** (scroll al formulario), pill de ubicación **Buenos Aires, Argentina** clickeable a Google Maps (`profile.maps`), orbes/grid de fondo sutiles y la **foto de perfil** (`src/assets/foto-curriculum.png`) dentro de un anillo degradado con badge de disponibilidad. El rol se dejó estático a pedido (sin efecto de tipeo).

### `src/components/About.jsx`
Sección «Sobre mí» con los párrafos del CV y 3 tarjetas de highlights: *Data & Cloud*, *Análisis & BI* y *Base sólida*.

### `src/components/Skills.jsx`
Tarjetas con el stack técnico agrupado (datos, código, cloud, BI) + el **gráfico RADAR** de `recharts` con los niveles de Python, SQL, ETL, Azure, Power BI y Spark.

### `src/components/Experience.jsx`
Trayectoria profesional con `@mui/lab` `Timeline` alternado: período, empresa, ubicación y bullets de logros. Muestra `Skeleton` durante la carga inicial.

### `src/components/Projects.jsx`
Las **5 tarjetas de proyectos personales** con el texto completo del CV (título, descripción, bullets con guion simple `-` y tags):
1. *Segmentación de Clientes – Wide World Importers* (incluye métricas animadas con `react-countup` y `Stepper` del pipeline ETL).
2. *Heladería Tucán – Desarrollo de E-commerce*.
3. *Call Center de Servicios de Internet*.
4. *Programación Médica y Atención al Paciente | Business Intelligence – Power BI*.
5. *LoWiCon – Proyecto Final UTN | Sistema de Monitoreo Edilicio*.

Al final de la sección está el bloque **Proyectos en GitHub**: una tarjeta clickeable al repositorio [sales-data-engineering](https://github.com/nataliurena1985/sales-data-engineering) (*Sales Data Engineering*, Python · Data Engineering) y, debajo, el **mapa de contribuciones** (`GitHubCalendar`) de `@nataliurena1985` en modo dark. No hay tabla de filtrado/ordenamiento: se priorizó mostrar el detalle completo de cada proyecto.

### `src/components/Education.jsx`
Educación formal, certificaciones e idiomas del CV en dos columnas con íconos.

### `src/components/Contact.jsx`
Formulario de 8 campos (nombre, email, empresa, tipo de consulta, stack, disponibilidad, presupuesto y mensaje con contador de 500 caracteres), validación HTML, estados `idle / loading / success / error`, `Alert` inline, `Snackbar` flotante y envío `POST /api/contact`. A la derecha, tarjetas de email, LinkedIn, **ubicación clickeable a Google Maps** (`profile.maps`) y «¿Qué puedo aportar?».

### `src/components/Footer.jsx`
Pie con marca «CU», nombre, año automático, créditos y enlaces a LinkedIn y email.

### `src/components/revealProps.js`
Props compartidas de `framer-motion` (`initial`, `whileInView`, `viewport`, `transition`) para aplicar el mismo `fade-in-up` a todas las secciones sin repetir código.

### `src/data/profile.js`
Fuente única de contenido del CV: nombre, rol, resumen, email, LinkedIn, enlace a Google Maps de `Buenos Aires, Argentina` (`maps`), about, skills, experiencia, los 5 proyectos (con `description`, `bullets`, `tags`, `metrics` y `pipeline`), educación, certificaciones e idiomas.

### `src/App.css` / `src/index.css` / `src/theme.js` / `index.html`
Estilos globales y por sección, variables de color (azul noche + violeta/lila), separación sutil entre secciones, jerarquía tipográfica responsive y tema MUI.

### `api/contact.js` (serverless de Vercel)
Recibe `POST /api/contact`, valida los datos en el servidor (email, campos obligatorios, tipos, longitudes), detecta si la key configurada es publishable/anon y rechaza enviarla, e inserta en `public.contactos` usando `SUPABASE_URL` + `SUPABASE_SERVICE_KEY`. **La service key nunca se expone al frontend.** Devuelve campos de diagnóstico (`detail`, `keyKind`, `missing`) para facilitar la configuración.

### `supabase/contactos.sql`
SQL para crear la tabla `public.contactos` en Supabase (columnas del formulario + `origen` y `leido`).

---

## Hooks de React usados

- **`useState`**
  - `src/App.jsx`: estado `loading` del loader inicial.
  - `src/components/Navbar.jsx`: menú mobile (`open`) y estado de scroll (`scrolled`).
  - `src/components/Experience.jsx`: estado `loading` del `Skeleton`.
  - `src/components/Contact.jsx`: valores del formulario, estado de envío (`idle/loading/success/error`), mensaje de feedback y `Snackbar`.
- **`useEffect`**
  - `src/App.jsx`: temporizador de 700 ms para ocultar el loader (con cleanup de `setTimeout`).
  - `src/components/Navbar.jsx`: listener de `scroll` (con cleanup).
  - `src/components/Experience.jsx`: temporizador de 500 ms para finalizar el `Skeleton` (con cleanup).

---

## Estructura del proyecto

```text
api/
  contact.js                 # API serverless (Vercel) para guardar contactos en Supabase
public/
  CV_Claudia_Urena.pdf    # CV descargable desde el hero
  favicon.svg             # Icono de la pestaña
  icons.svg
src/
  assets/
    foto-curriculum.png      # Foto de perfil usada en el hero y en el README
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
    revealProps.js           # Props compartidas de animación whileInView
  data/
    profile.js               # Todo el contenido del CV
  App.jsx                    # ThemeProvider + CssBaseline + loader
  App.css                    # Estilos de secciones, hero y tarjetas
  index.css                  # Variables de color y tipografía base
  main.jsx                   # Arranque de React
  theme.js                   # Tema MUI oscuro (Inter / violeta + lila)
index.html                   # Fuentes Google Fonts + metadatos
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

Configurar en **Vercel → Project Settings → Environment Variables**:

```env
SUPABASE_URL=https://<tu-proyecto>.supabase.co
SUPABASE_SERVICE_KEY=<tu_secret_key_o_service_role_key>
```

Notas:
- Usar la **Secret key** / `service_role` (servidor), **no** la Publishable/anon.
- No usar prefijo `VITE_` para la service key (nunca va al bundle del cliente).
- Después de cambiar variables en Vercel, hacer **Redeploy**.
- En **Deployment Protection**, dejar «Require Login» en **OFF** para que el sitio sea público desde el celular.

### 3) Probar API localmente

```bash
npx vercel dev
```

## Scripts disponibles

- `npm run dev`: inicia entorno de desarrollo (Vite)
- `npm run build`: genera build de producción
- `npm run preview`: previsualiza el build
- `npm run lint`: ejecuta ESLint

---

## Resumen de todo lo realizado

1. **Estructura y contenido**: portfolio armado desde cero en componentes por sección, con todo el contenido del CV centralizado en `src/data/profile.js`.
2. **Navegación y redes**: navbar fija con enlaces a todas las secciones, scroll suave, menú mobile e íconos de LinkedIn y Gmail (`react-icons`).
3. **Identidad visual**: fondo azul noche (`#0a1024`), paleta violeta / lila / blanco, degradados violetas sutiles, mejor separación entre secciones, diseño responsive y jerarquía tipográfica clara en **Inter** (JetBrains Mono 500 para etiquetas/skills): nombre 64 px, rol 26 px, títulos de sección 36 px, subtítulos 22 px, descriptivo 17 px, navbar y botones 15 px, etiquetas 14 px (adaptados en tablets y celulares). Botones del hero: **Descargar CV** y **Contactarme**.
4. **Foto de perfil**: integrada en el hero (`src/assets/foto-curriculum.png`) y mostrada también en este README.
5. **Formulario + backend**: 8 campos con validación, feedback `Alert` + `Snackbar`, API `/api/contact` en Vercel e inserción segura en Supabase (`contactos`).
6. **MUI**: `Timeline` alternado con puntos animados, `Skeleton` de carga, `Stepper` del pipeline ETL, `Alert` y `Snackbar`.
7. **Loader**: `ClipLoader` de `react-spinners` con import nombrado (evita pantalla en blanco en Vite).
8. **Proyectos exactos**: los 5 proyectos personales del CV con el texto completo y bullets con guion simple `-`; se quitó la tabla `DataGrid` de filtrado/ordenamiento para mostrar directamente las tarjetas.
9. **Visualización y animaciones**: `framer-motion` (fade-in-up al hacer scroll), `react-countup` (métricas del proyecto ETL), `recharts` (RADAR de skills) y `react-github-calendar` (contribuciones en modo dark). El efecto de tipeo del hero se descartó y el rol quedó como texto fijo.
10. **Deploy y documentación**: publicación en Vercel desde GitHub, esta documentación completa y verificación de build y render sin errores de consola.
11. **Ubicación y CV**: enlace a Google Maps de *Buenos Aires, Argentina* en el hero y en Contacto (`profile.maps`); CV real en `public/CV_Claudia_Urena.pdf` descargable desde el botón **Descargar CV**.
12. **GitHub y ajustes finales**: sección «Proyectos en GitHub» con tarjeta al repo `nataliurena1985/sales-data-engineering` (*Sales Data Engineering*, Python · Data Engineering) + mapa de contribuciones; se quitó el saludo «Hola, soy» del inicio del hero para un arranque más limpio; título y metadatos de `index.html` con codificación UTF-8 correcta (`Claudia Ureña`).
