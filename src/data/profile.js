export const profile = {
  name: "Claudia Ureña",
  role: "Data Engineer | Python | SQL | Azure | Big Data",
  location: "Buenos Aires, Argentina",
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
      title: "Sales Data Engineering",
      description:
        "Pipeline ETL end-to-end para procesamiento y análisis de datos de ventas, desde la ingesta hasta la visualización.",
      bullets: [
        "Extracción de datos desde fuentes múltiples y carga en capas de ingesta.",
        "Transformación, validación y modelado para análisis confiable de métricas comerciales.",
        "Disponibilización en dashboard para seguimiento de indicadores de negocio.",
      ],
      tags: ["Python", "SQL", "ETL", "Data Pipeline", "Dashboard"],
      year: 2025,
      type: "Data",
      pipeline: ["Extract", "Transform", "Validate", "Load", "Dashboard"],
    },
    {
      title: "Segmentación de Clientes – Wide World Importers",
      description:
        "Solución de análisis de datos para optimizar ventas y segmentar clientes mediante indicadores KPI.",
      bullets: [
        "Procesos ETL con Azure Data Factory integrando datos desde SQL Server hacia Azure Data Lake Storage (ADLS) en formato Parquet.",
        "Procesamiento y transformación con Azure Databricks y SQL, generando archivos CSV para su análisis.",
      ],
      tags: ["Azure Data Factory", "ADLS", "Databricks", "SQL", "ETL"],
      year: 2024,
      type: "Data",
    },
    {
      title: "Heladería Tucán – E-commerce",
      description:
        "Aplicación web para una heladería artesanal, orientada a la presentación de productos y compras online.",
      bullets: [
        "Interfaces con React.js y React Router, componentes reutilizables, Context API y Redux para el carrito.",
        "Integración de Firebase y Cloud Firestore para la gestión de datos.",
      ],
      tags: ["React", "Redux", "Firebase", "JavaScript"],
      year: 2023,
      type: "Web",
    },
    {
      title: "Call Center de Servicios de Internet",
      description:
        "Aplicación para optimizar la atención al cliente y la gestión de servicios de Internet.",
      bullets: [
        "Interfaces en Power Apps con autenticación y acceso por roles (Asesor y Supervisor).",
        "Gestión de datos en Microsoft Dataverse y funciones para facturación, planes, autorizaciones y tickets.",
      ],
      tags: ["Power Apps", "Dataverse", "Automatización"],
      year: 2024,
      type: "Web",
    },
    {
      title: "Programación Médica y Atención al Paciente – BI",
      description:
        "Análisis de datos de programación médica y atención de pacientes (consultas presenciales y teleconsultas).",
      bullets: [
        "Modelo dimensional (Data Mart) con tablas de hechos y dimensiones, medidas DAX e indicadores KPI.",
        "Dashboards interactivos en Power BI para analizar citas, productividad médica, demanda y eficiencia.",
      ],
      tags: ["Power BI", "DAX", "Data Mart", "KPI"],
      year: 2025,
      type: "Data",
    },
    {
      title: "LoWiCon – Sistema de Monitoreo Edilicio",
      description:
        "Proyecto final UTN: sistema de monitoreo y control remoto de instalaciones.",
      bullets: [
        "Diseño con ESP8266, WiFi y Firebase; autenticación segura e interfaces web y Android con HTML y Bootstrap.",
        "Integración de sensores para supervisar bombas, calderas y flotadores, con validación mediante KPI.",
      ],
      tags: ["IoT", "ESP8266", "Firebase", "HTML", "Bootstrap"],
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
