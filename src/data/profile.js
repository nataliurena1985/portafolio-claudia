export const profile = {
  name: "Claudia Ureña",
  role: "Data Engineer | Python | SQL | Azure | Big Data",
  location: "Buenos Aires, Argentina",
  maps: "https://www.google.com/maps/search/?api=1&query=Buenos+Aires%2C+Argentina",
  email: "curenaclaros@frba.utn.edu.ar",
  linkedin: "https://www.linkedin.com/in/claudia-ureña",
  linkedinLabel: "linkedin.com/in/claudia-ureña",
  summary:
    "Ingeniera Electrónica con experiencia en desarrollo de software full-stack y sistemas embebidos, orientada al campo de la Ingeniería de Datos y las tecnologías Cloud. Manejo de Python, T-SQL, PL/SQL, Power BI y Microsoft Power Apps. Experiencia en extracción e integración de datos desde APIs, desarrollo y optimización de pipelines ETL/ELT, y soluciones de Data Warehouse y Data Lake en entornos Microsoft Azure y Databricks. Conocimientos en Inteligencia Artificial Generativa (LLM) y Machine Learning.",
  about: [
    "Soy Ingeniera Electrónica graduada de la UTN Buenos Aires, con un recorrido que combina desarrollo de firmware, sistemas embebidos y, actualmente, ingeniería de datos en la nube.",
    "Me apasiona transformar datos en información útil: diseño pipelines ETL/ELT, modelo datos y construyo soluciones analíticas sobre Azure y Databricks que ayudan a tomar mejores decisiones.",
  ],
  skills: [
    {
      title: "Ingeniería de Datos",
      items: [
        "ETL / ELT",
        "Pipelines de datos",
        "Ingesta e integración",
        "Calidad y modelado de datos",
        "Data Warehouse",
        "Data Lake",
        "DataStage",
        "Azure Data Factory",
      ],
    },
    {
      title: "Lenguajes y Bases de Datos",
      items: ["Python", "SQL", "T-SQL", "PL/SQL", "PostgreSQL", "SQL Server", "Oracle", "MySQL"],
    },
    {
      title: "Big Data y Cloud",
      items: [
        "Apache Spark",
        "Hadoop / HDFS / Hive",
        "Kafka",
        "Batch y Streaming",
        "Arquitectura Medallion",
        "AWS",
        "Azure",
        "Databricks",
        "PySpark",
        "Delta Lake",
      ],
    },
    {
      title: "Desarrollo y BI",
      items: ["FastAPI", "APIs REST", "Streamlit", "Power BI", "Grafana", "Git", "GitHub"],
    },
  ],
  experience: [
    {
      role: "Algoritmos y Estructura de Datos",
      company: "Universidad del Delta",
      location: "Buenos Aires, Argentina",
      period: "2026",
      bullets: [
        "Estructuras de datos lineales y no lineales: arrays, listas enlazadas, árboles y grafos.",
        "Implementación de algoritmos de búsqueda, ordenamiento y recursividad.",
        "Estructuras avanzadas: árboles balanceados, heaps y tablas hash.",
      ],
    },
    {
      role: "Desarrolladora de Firmware",
      company: "Rotofrance",
      location: "Buenos Aires, Argentina",
      period: "2022 – 2024",
      bullets: [
        "Desarrollo de firmware en C para microcontroladores STM32, aplicado a la automatización industrial.",
        "Integración de sensores, actuadores y protocolos de comunicación en sistemas embebidos.",
        "Optimización de procesos en tiempo real y elaboración de informes técnicos.",
      ],
    },
    {
      role: "Pasantía en Microelectrónica",
      company: "INTI (Instituto Nacional de Tecnología Industrial)",
      location: "Buenos Aires, Argentina",
      period: "2021 – 2022",
      bullets: [
        "Diseño y fabricación de calefactores de película delgada en el laboratorio de Microelectrónica.",
        "Simulaciones, ensayos y mediciones para evaluar el rendimiento térmico de los dispositivos.",
        "Aplicación de protocolos de seguridad y procedimientos técnicos en laboratorio.",
      ],
    },
    {
      role: "Tutor Docente de Física, Matemática y Arquitectura de Computadoras",
      company: "UTN",
      location: "Buenos Aires, Argentina",
      period: "2014 – 2025",
      bullets: [
        "Acompañamiento a estudiantes en la resolución de ejercicios de física, matemáticas y arquitectura de computadoras.",
        "Coordinación de tutorías grupales y acompañamiento de prácticas para Arquitectura de Computadoras (lógica digital, sistemas de numeración, álgebra de Boole, memorias, paginación).",
      ],
    },
  ],
  projects: [
    {
      title: "Segmentación de Clientes – Wide World Importers",
      description:
        "Desarrollo de una solución de análisis de datos para optimizar ventas y segmentar clientes mediante indicadores KPI.",
      bullets: [
        "Implementación de procesos ETL con Azure Data Factory para integrar datos desde SQL Server hacia Azure Data Lake Storage (ADLS) en formato Parquet.",
        "Procesamiento y transformación de datos con Azure Databricks y SQL, generando archivos CSV para su análisis.",
      ],
      tags: ["Azure Data Factory", "SQL Server", "ADLS", "Parquet", "Azure Databricks", "SQL", "CSV", "KPI", "ETL"],
      year: 2024,
      type: "Data",
      metrics: [
        { value: 2285582, label: "filas", separator: "," },
        { value: 21, label: "checks OK" },
        { value: 5, label: "tablas" },
        { value: 4, label: "canales" },
        { value: 4, label: "continentes" },
      ],
      pipeline: ["Extract", "Transform", "Validate", "Load", "Dashboard"],
    },
    {
      title: "Heladería Tucán – Desarrollo de E-commerce",
      description:
        "Desarrollo de una aplicación web para una heladería artesanal, orientada a la presentación de productos y compras online.",
      bullets: [
        "Implementación de interfaces con React.js y React Router, utilizando componentes reutilizables, Context API y Redux para gestionar el carrito de compras.",
        "Integración de Firebase y Cloud Firestore para la gestión de datos. Tecnologías: JavaScript, CSS y Vercel.",
      ],
      tags: ["React.js", "React Router", "Context API", "Redux", "Firebase", "Cloud Firestore", "JavaScript", "CSS", "Vercel"],
      year: 2023,
      type: "Web",
    },
    {
      title: "Call Center de Servicios de Internet",
      description:
        "Desarrollo de una aplicación para optimizar la atención al cliente y la gestión de servicios de Internet.",
      bullets: [
        "Implementación de interfaces en Power Apps, con autenticación y acceso por roles (Asesor y Supervisor).",
        "Gestión de datos en Microsoft Dataverse y desarrollo de funciones para facturación, planes, autorizaciones y tickets de seguimiento.",
      ],
      tags: ["Power Apps", "Microsoft Dataverse", "Automatización", "Roles", "Facturación", "Tickets"],
      year: 2024,
      type: "Web",
    },
    {
      title: "Programación Médica y Atención al Paciente | Business Intelligence – Power BI",
      description:
        "Análisis de datos de programación médica y atención de pacientes, incluyendo consultas presenciales y teleconsultas del primer semestre de 2025.",
      bullets: [
        "Diseño de un modelo dimensional (Data Mart), integrando tablas de hechos y dimensiones de profesionales, especialidades, servicios, actividades y calendario, con medidas DAX e indicadores KPI.",
        "Desarrollo de dashboards interactivos en Power BI para analizar citas, productividad médica, demanda asistencial y eficiencia de la atención.",
      ],
      tags: ["Power BI", "DAX", "Data Mart", "KPI", "Business Intelligence"],
      year: 2025,
      type: "Data",
    },
    {
      title: "LoWiCon – Proyecto Final UTN | Sistema de Monitoreo Edilicio",
      description:
        "Diseño y desarrollo de un sistema de monitoreo y control remoto de instalaciones mediante ESP8266, Wifi y Firebase.",
      bullets: [
        "Implementación de autenticación segura e interfaces web y Android con HTML y Bootstrap, incorporando gráficos y monitoreo en tiempo real.",
        "Integración de sensores para supervisar y controlar bombas, calderas y flotadores, realizando pruebas y validación mediante indicadores KPI.",
      ],
      tags: ["ESP8266", "WiFi", "Firebase", "HTML", "Bootstrap", "Android", "IoT", "KPI"],
      year: 2023,
      type: "Web",
    },
  ],
  education: [
    {
      degree: "Ingeniería Electrónica",
      place: "Universidad Tecnológica Nacional (UTN), Buenos Aires",
      period: "Graduada en marzo de 2023",
    },
    {
      degree: "Maestro Mayor de Obras",
      place: "Escuela Técnica N°13 DE 21",
      period: "2006",
    },
  ],
  certifications: [
    "Fundamentos de Base de Datos (UTN.BA e-Learning)",
    "T-SQL y PL/SQL Avanzado",
    "IA Generativa con LLM",
    "Machine Learning",
    "Automatización e IA con Microsoft Power Platform",
    "AWS · Azure · Databricks con Azure",
    "Diseño Web · Node · React",
  ],
  languages: [
    { name: "Inglés", level: "B2 (Intermedio)" },
    { name: "Español", level: "Nativo" },
  ],
};