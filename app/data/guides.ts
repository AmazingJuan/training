/**
 * Technical guides for high-intent B2B searches in Colombia and Central America.
 * Every guide stays strictly within verified ISO standards, Colombian regulations
 * and Training Corporation's official service lines (no invented statistics or claims).
 */

export interface GuideSection {
  id: string
  heading: Loc
  paragraphs: Loc[]
  bullets?: Loc[]
}

export interface Guide {
  slug: string
  date: string
  readingMinutes: number
  /** Related service line slug (matches app/data/services.ts). */
  line: string
  /** Optional related diploma course slug (matches app/data/courses.ts). */
  courseSlug?: string
  /** Preset option for InlineQuoteSection ('linea:...' or 'programa:...'). */
  presetService: string
  title: Loc
  seo: { title: Loc, description: Loc }
  lede: Loc
  sections: GuideSection[]
  faqs: { q: Loc, a: Loc }[]
  cta: {
    title: Loc
    text: Loc
    formHeading: Loc
    submitLabel: Loc
    whatsappText: string
  }
}

export const guides: Guide[] = [
  {
    slug: 'iso-55001-2024-gestion-de-activos-colombia',
    date: '2026-12-12',
    readingMinutes: 6,
    line: 'gestion-de-activos',
    courseSlug: 'diplomado-gestion-de-activos',
    presetService: 'linea:gestion-de-activos',
    title: {
      es: 'ISO 55001:2024 en Colombia: requisitos clave, CREG 015 y preparación para auditoría',
      en: 'ISO 55001:2024 in Colombia: key requirements, CREG 015 and audit readiness',
    },
    seo: {
      title: {
        es: 'Guía ISO 55001:2024 en Colombia: CREG 015 y auditoría',
        en: 'ISO 55001:2024 guide in Colombia: CREG 015 & auditing',
      },
      description: {
        es: 'Requisitos clave de gestión de activos ISO 55001:2024, marco CREG 015 y Resolución 101 013, lista de verificación para auditoría interna y formación de auditores.',
        en: 'Key ISO 55001:2024 asset management requirements, CREG 015 and Resolution 101 013 context, internal audit checklist and lead auditor training.',
      },
    },
    lede: {
      es: 'Cómo estructurar, auditar y mantener un sistema de gestión de activos alineado con NTC-ISO 55001:2024 y la regulación del sector eléctrico y alumbrado público en Colombia.',
      en: 'How to structure, audit and maintain an asset management system aligned with NTC-ISO 55001:2024 and Colombian electricity and public lighting regulations.',
    },
    sections: [
      {
        id: 'marco-regulatorio',
        heading: { es: 'Por qué ISO 55001 es estratégica en Colombia', en: 'Why ISO 55001 matters in Colombia' },
        paragraphs: [
          {
            es: 'En organizaciones intensivas en activos —especialmente operadores de red, transmisores, generadores de energía y sistemas de alumbrado público— la gestión de activos dejó de ser una buena práctica opcional para convertirse en un eje regulatorio y financiero.',
            en: 'For asset-intensive organizations—especially electricity network operators, transmission and generation companies, and public lighting systems—asset management is no longer optional: it is a core regulatory and financial pillar.',
          },
          {
            es: 'En Colombia, resoluciones como la CREG 015 de 2018 (para operadores de red) y la Resolución CREG 101 013 (para alumbrado público) exigen demostrar que los activos críticos se gestionan durante todo su ciclo de vida equilibrando costo, riesgo y desempeño.',
            en: 'In Colombia, regulations such as CREG 015 of 2018 (for network operators) and CREG Resolution 101 013 (for public lighting) require organizations to demonstrate full life-cycle asset management balancing cost, risk and performance.',
          },
        ],
      },
      {
        id: 'pilares-iso-55001',
        heading: { es: 'Pilares que evalúa una auditoría ISO 55001:2024', en: 'Core pillars evaluated in an ISO 55001:2024 audit' },
        paragraphs: [
          {
            es: 'Una auditoría de valor no se limita a revisar procedimientos por proceso: verifica la trazabilidad desde la estrategia corporativa hasta la operación en campo y la información financiera de los activos.',
            en: 'A value-adding audit does not stop at checking siloed procedures: it verifies line of sight from corporate strategy down to field operations and financial asset records.',
          },
        ],
        bullets: [
          {
            es: 'Alineación estratégica (PEGA–SAMP): coherencia entre objetivos organizacionales, política de gestión de activos y el Plan Estratégico de Gestión de Activos.',
            en: 'Strategic alignment (SAMP): consistency between organizational objectives, asset management policy and the Strategic Asset Management Plan.',
          },
          {
            es: 'Planeación táctica y operativa: despliegue de planes de gestión de activos por criticidad, mantenimiento, reposición e inversión (CAPEX/OPEX).',
            en: 'Tactical and operational planning: asset management plans driven by criticality, maintenance, renewal and investment (CAPEX/OPEX).',
          },
          {
            es: 'Toma de decisiones basada en valor y riesgo: criterios documentados para priorizar inversiones y gestionar riesgos técnicos, regulatorios y financieros.',
            en: 'Value- and risk-based decision-making: documented criteria to prioritize investments and manage technical, regulatory and financial risks.',
          },
          {
            es: 'Requisitos de información: calidad, completitud y gobierno de los datos de inventario, condición, fallas y costos de los activos.',
            en: 'Information requirements: quality, completeness and governance of asset inventory, condition, failure and cost data.',
          },
          {
            es: 'Participación de procesos habilitadores: integración real de finanzas, compras, talento humano, tecnología y control de contratistas.',
            en: 'Enabling processes: effective integration of finance, procurement, human resources, IT and contractor oversight.',
          },
        ],
      },
      {
        id: 'checklist-auditoria',
        heading: { es: 'Lista de verificación previa a su auditoría interna', en: 'Pre-audit readiness checklist' },
        paragraphs: [
          {
            es: 'Antes de programar la auditoría interna o la transición a ISO 55001:2024, conviene verificar estos seis puntos críticos con los líderes de proceso:',
            en: 'Before scheduling an internal audit or transitioning to ISO 55001:2024, review these six checkpoints with process owners:',
          },
        ],
        bullets: [
          {
            es: '¿El PEGA (SAMP) refleja las prioridades vigentes de negocio y las metas de calidad del servicio o regulación aplicables?',
            en: 'Does the SAMP reflect current business priorities and applicable service-quality or regulatory targets?',
          },
          {
            es: '¿Existe una metodología consistente de criticidad de activos que sustente los planes de mantenimiento e inversión?',
            en: 'Is there a consistent asset criticality methodology backing maintenance and capital investment plans?',
          },
          {
            es: '¿Se reconcilian los registros técnicos de los activos en campo con los registros contables y financieros?',
            en: 'Are technical field asset registers reconciled with accounting and financial records?',
          },
          {
            es: '¿Los indicadores de gestión de activos miden desempeño, riesgo y costo del ciclo de vida, y no solo ejecución presupuestal?',
            en: 'Do asset management KPIs measure life-cycle performance, risk and cost rather than just budget execution?',
          },
          {
            es: '¿El personal clave y los auditores internos cuentan con competencia actualizada en ISO 55001:2024 e ISO 19011?',
            en: 'Do key staff and internal auditors hold up-to-date competence in ISO 55001:2024 and ISO 19011?',
          },
          {
            es: '¿Las acciones derivadas de auditorías previas muestran eficacia real y cierre oportuno de no conformidades?',
            en: 'Do corrective actions from prior audits demonstrate genuine effectiveness and timely closure?',
          },
        ],
      },
      {
        id: 'como-acompanamos',
        heading: { es: 'Cómo fortalecer la capacidad interna de su equipo', en: 'Building internal capability across your team' },
        paragraphs: [
          {
            es: 'Las organizaciones que obtienen mayor retorno de ISO 55001 combinan el acompañamiento técnico externo en diagnóstico o auditoría con la formación estructurada de sus equipos en planeación estratégica, táctica, operativa y auditoría.',
            en: 'Organizations that capture the highest return from ISO 55001 combine external diagnosis or auditing with structured training for their internal teams in strategic, tactical, operational planning and auditing.',
          },
          {
            es: 'Como miembro corporativo de The Institute of Asset Management (IAM), Training Corporation acompaña a empresas del sector eléctrico e industrial mediante consultoría, auditoría interna ISO 55001 y nuestro Diplomado virtual en gestión de activos (120 horas, con norma ISO 55001:2024 original y certificación opcional de auditor líder).',
            en: 'As a corporate member of The Institute of Asset Management (IAM), Training Corporation supports electricity and industrial companies through consulting, ISO 55001 internal audits and our 120-hour live online Diploma program in asset management (with an original copy of ISO 55001:2024 and optional lead auditor certification).',
          },
        ],
      },
    ],
    faqs: [
      {
        q: { es: '¿Qué empresas en Colombia están obligadas a implementar ISO 55001?', en: 'Which organizations in Colombia are required to implement ISO 55001?' },
        a: {
          es: 'Los operadores de red del sector eléctrico bajo la Resolución CREG 015 de 2018 y los sistemas de alumbrado público bajo la Resolución CREG 101 013 tienen exigencias regulatorias ligadas a sistemas de gestión de activos, además de empresas industriales, de agua, energía y minería que la adoptan por competitividad.',
          en: 'Electricity distribution network operators under CREG Resolution 015 of 2018 and public lighting systems under CREG Resolution 101 013 face regulatory asset management requirements, alongside industrial, water, energy and mining firms adopting it for competitiveness.',
        },
      },
      {
        q: { es: '¿Cuánto toma preparar una auditoría interna ISO 55001?', en: 'How long does it take to prepare an ISO 55001 internal audit?' },
        a: {
          es: 'Depende del tamaño, número de sedes y madurez del sistema. Generalmente la planeación del programa de auditoría inicia entre 4 y 6 semanas antes de la ejecución en campo o híbrida, asegurando revisión documental previa y agendas coordinadas con los procesos técnicos y financieros.',
          en: 'It depends on organization size, sites and system maturity. Typically, audit program planning starts 4 to 6 weeks prior to field or hybrid execution, ensuring pre-audit document review and coordinated agendas across technical and financial processes.',
        },
      },
      {
        q: { es: '¿Puedo formar a mi equipo como auditores internos o líderes en ISO 55001:2024?', en: 'Can I train my team as internal or lead auditors in ISO 55001:2024?' },
        a: {
          es: 'Sí. Ofrecemos tanto cursos cerrados a la medida (fundamentos y formación de auditores internos) como el Diplomado en gestión de activos de 120 horas en modalidad virtual en directo, con opción de certificación como auditor líder ISO 55001:2024.',
          en: 'Yes. We offer both tailored in-company courses (foundations and internal auditor qualification) and our 120-hour live online Diploma program in asset management with optional ISO 55001:2024 lead auditor certification.',
        },
      },
    ],
    cta: {
      title: { es: '¿Planea implementar, auditar o formarse en ISO 55001:2024?', en: 'Planning to implement, audit or train in ISO 55001:2024?' },
      text: {
        es: 'Cuéntenos si necesita auditoría interna, consultoría para transición a ISO 55001:2024 o información del Diplomado en gestión de activos.',
        en: 'Tell us whether you need internal auditing, ISO 55001:2024 transition consulting or details on our Asset Management diploma.',
      },
      formHeading: { es: 'Solicite orientación o cotización en ISO 55001', en: 'Request guidance or a quotation on ISO 55001' },
      submitLabel: { es: 'Solicitar propuesta ISO 55001', en: 'Request ISO 55001 proposal' },
      whatsappText: 'Hola, leí la guía de ISO 55001:2024 y quiero información sobre auditoría, consultoría o el diplomado.',
    },
  },
  {
    slug: 'auditoria-interna-sg-sst-iso-45001-colombia',
    date: '2026-12-12',
    readingMinutes: 5,
    line: 'hseq',
    presetService: 'linea:hseq',
    title: {
      es: 'Auditoría interna SG-SST e ISO 45001 en Colombia: Decreto 1072 y Resolución 0312',
      en: 'Internal OHS (SG-SST) & ISO 45001 auditing in Colombia: Decree 1072 and Resolution 0312',
    },
    seo: {
      title: {
        es: 'Auditoría interna SG-SST e ISO 45001: Decreto 1072 y Res. 0312',
        en: 'SG-SST & ISO 45001 internal audit in Colombia: Decree 1072',
      },
      description: {
        es: 'Guía práctica para preparar y ejecutar auditorías internas de seguridad y salud en el trabajo (SG-SST, Decreto 1072, Res. 0312) y certificación NTC-ISO 45001:2018.',
        en: 'Practical guide to preparing and conducting occupational health and safety internal audits (SG-SST, Decree 1072, Res. 0312) and NTC-ISO 45001:2018 certification.',
      },
    },
    lede: {
      es: 'Qué exige la normativa colombiana en seguridad y salud en el trabajo, cómo se integra con NTC-ISO 45001:2018 y qué evidencias revisa una auditoría interna eficaz.',
      en: 'What Colombian occupational health and safety regulations require, how they align with NTC-ISO 45001:2018 and what evidence an effective internal audit verifies.',
    },
    sections: [
      {
        id: 'sg-sst-vs-iso-45001',
        heading: { es: 'SG-SST obligatorio vs. certificación ISO 45001:2018', en: 'Mandatory SG-SST vs. ISO 45001:2018 certification' },
        paragraphs: [
          {
            es: 'En Colombia, toda organización pública o privada debe implementar y mantener el Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST) conforme al Decreto 1072 de 2015 y los estándares mínimos de la Resolución 0312 de 2019, lo que incluye realizar al menos una auditoría anual de cumplimiento.',
            en: 'In Colombia, every public and private organization must implement and maintain an Occupational Health and Safety Management System (SG-SST) under Decree 1072 of 2015 and the minimum standards of Resolution 0312 of 2019, including an annual compliance audit.',
          },
          {
            es: 'La norma internacional NTC-ISO 45001:2018 comparte el ciclo PHVA con el SG-SST, pero profundiza en contexto organizacional, liderazgo, participación y consulta de los trabajadores, gestión de riesgos y oportunidades y control de contratistas. Auditar ambos marcos de forma integrada evita duplicidades y prepara a la empresa para certificación de tercera parte.',
            en: 'NTC-ISO 45001:2018 shares the PDCA cycle with Colombia’s SG-SST while going deeper into organizational context, leadership, worker participation and consultation, risk and opportunity management, and contractor control. Auditing both frameworks together eliminates duplication and builds readiness for third-party certification.',
          },
        ],
      },
      {
        id: 'que-revisa-la-auditoria',
        heading: { es: 'Aspectos críticos que verifica una auditoría interna de SST', en: 'Critical areas verified in an internal OHS audit' },
        paragraphs: [
          {
            es: 'Más allá de comprobar carpetas documentales, una auditoría interna rigurosa contrasta el sistema contra la realidad operativa mediante entrevistas, inspección de áreas y observación en campo:',
            en: 'Beyond reviewing folders, a rigorous internal audit tests the system against operational reality through interviews, workplace inspections and field observation:',
          },
        ],
        bullets: [
          {
            es: 'Matriz de identificación de peligros, evaluación y valoración de riesgos (IPEVR) actualizada y coherente con los controles reales en campo.',
            en: 'Hazard identification and risk assessment matrices kept up to date and consistent with actual field controls.',
          },
          {
            es: 'Cumplimiento de requisitos legales aplicables (matriz legal de SST, licencias, exámenes médicos ocupacionales y reportes).',
            en: 'Compliance with applicable legal requirements (OHS legal matrix, licenses, occupational medical exams and reporting).',
          },
          {
            es: 'Control operacional de contratistas, subcontratistas y actividades de alto riesgo (trabajo en alturas, riesgo eléctrico, espacios confinados).',
            en: 'Operational control of contractors, subcontractors and high-risk work (working at heights, electrical hazards, confined spaces).',
          },
          {
            es: 'Funcionamiento efectivo del COPASST, Comité de Convivencia Laboral y mecanismos de participación y consulta.',
            en: 'Effective operation of the joint OHS committee (COPASST), workplace coexistence committee and consultation channels.',
          },
          {
            es: 'Preparación y respuesta ante emergencias, investigación de incidentes/accidentes y eficacia de las acciones correctivas.',
            en: 'Emergency preparedness and response, incident/accident investigation and effectiveness of corrective actions.',
          },
          {
            es: 'Indicadores de estructura, proceso y resultado, más la revisión por la alta dirección con toma de decisiones documentada.',
            en: 'Structure, process and outcome KPIs, plus top management review with documented decisions.',
          },
        ],
      },
      {
        id: 'errores-frecuentes',
        heading: { es: 'Hallazgos frecuentes que conviene prevenir', en: 'Common findings worth preventing early' },
        paragraphs: [
          {
            es: 'En auditorías a empresas industriales, de energía y servicios, los hallazgos recurrentes suelen concentrarse en la trazabilidad documental de contratistas, la actualización de controles cuando cambian procesos o proyectos en campo, y el seguimiento real a la eficacia de los planes de acción.',
            en: 'Across industrial, energy and service organizations, recurring findings typically center on contractor documentation traceability, updating controls when field processes or projects change, and verifying the actual effectiveness of action plans.',
          },
          {
            es: 'Training Corporation cuenta con licencia vigente de SST y certificación propia en ISO 9001:2015 e ISO 45001:2018 por Bureau Veritas, y ejecuta auditorías internas integradas y consultoría en todo el país.',
            en: 'Training Corporation holds an active OHS license and its own Bureau Veritas ISO 9001:2015 and ISO 45001:2018 certifications, delivering integrated internal audits and consulting nationwide.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: { es: '¿Quién puede realizar la auditoría interna anual del SG-SST en Colombia?', en: 'Who can conduct the annual SG-SST internal audit in Colombia?' },
        a: {
          es: 'Conforme al Decreto 1072 de 2015, la auditoría debe ser planificada con participación del COPASST y ejecutada por personas idóneas e independientes de la actividad auditada, ya sean auditores internos calificados o una firma auditora externa independiente.',
          en: 'Under Decree 1072 of 2015, the audit must be planned with COPASST participation and carried out by competent personnel independent from the audited activity—either qualified internal auditors or an independent external audit firm.',
        },
      },
      {
        q: { es: '¿Se puede auditar SG-SST, ISO 45001, ISO 9001 e ISO 14001 en un solo ejercicio?', en: 'Can SG-SST, ISO 45001, ISO 9001 and ISO 14001 be audited together?' },
        a: {
          es: 'Sí. Una auditoría interna integrada optimiza el tiempo de los líderes de proceso, reduce costos operativos y permite identificar hallazgos transversales en calidad, ambiente y seguridad y salud en el trabajo.',
          en: 'Yes. An integrated internal audit optimizes process owners’ time, reduces operational costs and uncovers cross-cutting findings across quality, environment and occupational health and safety.',
        },
      },
      {
        q: { es: '¿Ofrecen preparación antes de una auditoría externa de certificación ISO 45001?', en: 'Do you support readiness ahead of an external ISO 45001 certification audit?' },
        a: {
          es: 'Sí. Realizamos diagnósticos de brechas, consultoría de implementación y auditorías internas preventivas para priorizar planes de acción antes de la visita del ente certificador.',
          en: 'Yes. We provide gap analyses, implementation consulting and preventive internal audits to prioritize action plans ahead of the certification body’s visit.',
        },
      },
    ],
    cta: {
      title: { es: '¿Necesita auditar o fortalecer su SG-SST / ISO 45001?', en: 'Need to audit or strengthen your SG-SST / ISO 45001 system?' },
      text: {
        es: 'Indíquenos el número de sedes, las normas a evaluar y la fecha estimada para prepararle una propuesta a la medida.',
        en: 'Share your number of sites, target standards and expected dates so we can prepare a tailored proposal.',
      },
      formHeading: { es: 'Solicite cotización de auditoría o consultoría SST / HSEQ', en: 'Request an OHS / HSEQ audit or consulting quote' },
      submitLabel: { es: 'Solicitar cotización SST / ISO 45001', en: 'Request OHS / ISO 45001 quote' },
      whatsappText: 'Hola, leí la guía de SG-SST e ISO 45001 y quiero cotizar una auditoría interna o consultoría.',
    },
  },
  {
    slug: 'formacion-auditores-internos-hseq-iso-19011',
    date: '2026-12-12',
    readingMinutes: 5,
    line: 'hseq',
    presetService: 'linea:hseq',
    title: {
      es: 'Cómo formar auditores internos HSEQ (ISO 9001, 14001, 45001 e ISO 19011)',
      en: 'How to train internal HSEQ auditors (ISO 9001, 14001, 45001 and ISO 19011)',
    },
    seo: {
      title: {
        es: 'Formación de auditores internos HSEQ en Colombia (ISO 19011)',
        en: 'HSEQ internal auditor training in Colombia (ISO 19011)',
      },
      description: {
        es: 'Competencias clave, metodología GTC-ISO 19011:2018 y estructura recomendada para formar y calificar auditores internos HSEQ (ISO 9001, 14001 y 45001) en su empresa.',
        en: 'Core competencies, GTC-ISO 19011:2018 methodology and recommended structure to train and qualify internal HSEQ auditors (ISO 9001, 14001 and 45001).',
      },
    },
    lede: {
      es: 'Qué debe incluir un programa de formación y calificación de auditores internos HSEQ para que las auditorías generen mejora real y no sean solo un trámite documental.',
      en: 'What an internal HSEQ auditor training and qualification program should include so audits drive real improvement rather than paperwork.',
    },
    sections: [
      {
        id: 'valor-auditor-interno',
        heading: { es: 'Por qué invertir en un equipo sólido de auditores internos HSEQ', en: 'Why invest in a strong internal HSEQ audit team' },
        paragraphs: [
          {
            es: 'Cuando una organización opera sistemas integrados de calidad (ISO 9001), ambiente (ISO 14001) y seguridad y salud en el trabajo (ISO 45001 / SG-SST), contar con auditores internos bien formados permite detectar brechas a tiempo, fortalecer la cultura preventiva y llegar con tranquilidad a las auditorías de seguimiento o recertificación.',
            en: 'When an organization runs integrated quality (ISO 9001), environmental (ISO 14001) and occupational health and safety (ISO 45001 / SG-SST) systems, well-trained internal auditors spot gaps early, build preventive culture and ensure smooth surveillance and recertification audits.',
          },
        ],
      },
      {
        id: 'metodologia-iso-19011',
        heading: { es: 'Qué enseña una buena formación basada en GTC-ISO 19011:2018', en: 'What effective GTC-ISO 19011:2018 training covers' },
        paragraphs: [
          {
            es: 'Un curso práctico de auditores internos HSEQ debe ir más allá de leer los numerales de cada norma; debe entrenar criterio auditor mediante talleres y casos aplicados a la operación real:',
            en: 'A practical internal HSEQ auditor course goes beyond reading clause numbers—it builds audit judgment through workshops and real operational cases:',
          },
        ],
        bullets: [
          {
            es: 'Interpretación integrada de la estructura de alto nivel en ISO 9001:2015, ISO 14001:2015 e ISO 45001:2018.',
            en: 'Integrated interpretation of the high-level structure across ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018.',
          },
          {
            es: 'Planificación del programa y plan de auditoría con enfoque basado en riesgos y procesos críticos.',
            en: 'Audit program and audit plan design using a risk-based focus on critical processes.',
          },
          {
            es: 'Técnicas de entrevista, muestreo, revisión documental y recolección de evidencia objetiva en modalidad presencial o virtual.',
            en: 'Interviewing, sampling, document review and objective evidence collection for both on-site and remote audits.',
          },
          {
            es: 'Redacción clara y sustentada de hallazgos (conformidades, observaciones, oportunidades de mejora y no conformidades).',
            en: 'Clear, evidence-backed writing of findings (conformities, observations, improvement opportunities and nonconformities).',
          },
          {
            es: 'Cierre de auditoría, presentación de resultados y verificación de eficacia de acciones correctivas.',
            en: 'Closing meetings, reporting results and verifying the effectiveness of corrective actions.',
          },
        ],
      },
      {
        id: 'modalidad-empresas',
        heading: { es: 'Cursos cerrados para empresas y actualización normativa', en: 'In-company courses and refresher programs' },
        paragraphs: [
          {
            es: 'En Training Corporation diseñamos cursos de fundamentos, formación y recalificación de auditores internos HSEQ (así como en huella de carbono ISO 14064-1, gestión de activos ISO 55001 y MIPG) adaptados al sector y a los procesos de cada organización, en modalidad virtual en directo o presencial.',
            en: 'At Training Corporation we design foundation, qualification and refresher courses for internal HSEQ auditors (as well as ISO 14064-1 carbon footprint, ISO 55001 asset management and MIPG) tailored to each organization’s sector and processes, delivered live online or on site.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: { es: '¿Los cursos de auditor interno HSEQ se dictan en modalidad virtual o presencial?', en: 'Are internal HSEQ auditor courses delivered online or on site?' },
        a: {
          es: 'Dictamos programas en modalidad virtual en directo (para equipos distribuidos en Colombia y Centroamérica) y presencial o híbrida según la necesidad de la empresa.',
          en: 'We deliver live online programs (for teams across Colombia and Central America) as well as on-site or hybrid formats depending on each company’s needs.',
        },
      },
      {
        q: { es: '¿Pueden incluir talleres con nuestros propios procedimientos y procesos?', en: 'Can workshops use our own procedures and processes?' },
        a: {
          es: 'Sí. En formación empresarial a la medida adaptamos los ejercicios prácticos de auditoría al sector y a la estructura de procesos de la organización para que el aprendizaje sea aplicable de inmediato.',
          en: 'Yes. In tailored corporate training we adapt practical audit exercises to your organization’s sector and process structure so learning applies immediately.',
        },
      },
      {
        q: { es: '¿Se entrega certificado de formación y calificación de auditor interno?', en: 'Do participants receive an internal auditor training and qualification certificate?' },
        a: {
          es: 'Sí, los participantes que cumplen la asistencia y la evaluación práctica reciben la certificación correspondiente como auditor interno en las normas cursadas.',
          en: 'Yes. Participants who meet attendance and practical assessment requirements receive certification as internal auditors for the standards covered.',
        },
      },
    ],
    cta: {
      title: { es: '¿Quiere formar o actualizar a sus auditores internos HSEQ?', en: 'Looking to train or upskill your internal HSEQ auditors?' },
      text: {
        es: 'Indíquenos cuántas personas participarán, qué normas desean cubrir (ISO 9001, 14001, 45001, MIPG) y si prefieren modalidad virtual o presencial.',
        en: 'Tell us how many participants you have, which standards to cover (ISO 9001, 14001, 45001, MIPG) and whether you prefer online or on-site delivery.',
      },
      formHeading: { es: 'Solicite propuesta de formación HSEQ', en: 'Request an HSEQ training proposal' },
      submitLabel: { es: 'Cotizar curso de auditores HSEQ', en: 'Request HSEQ auditor training quote' },
      whatsappText: 'Hola, quiero cotizar un curso de formación de auditores internos HSEQ para mi equipo.',
    },
  },
  {
    slug: 'iso-27001-2022-ciberseguridad-sector-electrico-cno',
    date: '2026-12-12',
    readingMinutes: 5,
    line: 'seguridad-de-la-informacion-y-ciberseguridad',
    presetService: 'linea:seguridad-de-la-informacion-y-ciberseguridad',
    title: {
      es: 'ISO/IEC 27001:2022 y ciberseguridad en el sector eléctrico: guía del C.N.O. y Ley 1581',
      en: 'ISO/IEC 27001:2022 and cybersecurity in the power sector: C.N.O. guideline and Law 1581',
    },
    seo: {
      title: {
        es: 'ISO/IEC 27001:2022 y ciberseguridad C.N.O. en Colombia',
        en: 'ISO/IEC 27001:2022 & C.N.O. cybersecurity in Colombia',
      },
      description: {
        es: 'Cómo abordar la implementación y auditoría de ISO/IEC 27001:2022, el Acuerdo C.N.O. 1960 de 2025 en el sector eléctrico y el cumplimiento de protección de datos (Ley 1581).',
        en: 'How to approach ISO/IEC 27001:2022 implementation and auditing, C.N.O. Agreement 1960 of 2025 in the power sector and personal data protection (Law 1581).',
      },
    },
    lede: {
      es: 'Claves para articular el Sistema de Gestión de Seguridad de la Información (SGSI) bajo ISO/IEC 27001:2022 con la guía de ciberseguridad del C.N.O. y la protección de datos personales en Colombia.',
      en: 'Key steps to align an Information Security Management System (ISMS) under ISO/IEC 27001:2022 with Colombia’s C.N.O. cybersecurity guideline and personal data protection.',
    },
    sections: [
      {
        id: 'contexto-iso-27001',
        heading: { es: 'Qué exige la versión ISO/IEC 27001:2022', en: 'What ISO/IEC 27001:2022 requires' },
        paragraphs: [
          {
            es: 'La actualización ISO/IEC 27001:2022 reorganizó los controles del Anexo A en cuatro grandes bloques temáticos —organizacionales, de personas, físicos y tecnológicos— e incorporó controles clave frente a amenazas actuales como inteligencia de amenazas, seguridad en servicios en la nube, preparación para la continuidad de negocio y prevención de fuga de datos.',
            en: 'ISO/IEC 27001:2022 reorganized Annex A into four themes—organizational, people, physical and technological—and introduced key controls addressing modern threats including threat intelligence, cloud service security, ICT readiness for business continuity and data leakage prevention.',
          },
        ],
      },
      {
        id: 'sector-electrico-cno',
        heading: { es: 'Ciberseguridad en el sector eléctrico (C.N.O.) y Ley 1581', en: 'Power sector cybersecurity (C.N.O.) and Law 1581' },
        paragraphs: [
          {
            es: 'Para los agentes del Sistema Interconectado Nacional en Colombia, la seguridad de la información abarca tanto los entornos administrativos (TI) como los entornos de operación y control (TO), sujetos a las directrices de ciberseguridad del Consejo Nacional de Operación (C.N.O.), incluido el Acuerdo C.N.O. 1960 de 2025.',
            en: 'For agents of Colombia’s National Interconnected System, information security spans both corporate IT and operational technology (OT), governed by the National Operation Council (C.N.O.) cybersecurity guidelines including C.N.O. Agreement 1960 of 2025.',
          },
          {
            es: 'En paralelo, el régimen colombiano de protección de datos personales (Ley 1581 de 2012) exige políticas, autorizaciones, gestión de incidentes y controles demostrables sobre bases de datos de clientes, colaboradores y proveedores.',
            en: 'In parallel, Colombia’s personal data protection framework (Law 1581 of 2012) requires demonstrable policies, consent governance, incident management and controls over customer, employee and supplier databases.',
          },
        ],
      },
      {
        id: 'ruta-auditoria',
        heading: { es: 'Hoja de ruta práctica en 5 pasos', en: 'Practical 5-step roadmap' },
        paragraphs: [
          {
            es: 'Para avanzar con orden hacia la conformidad o la certificación sin sobredimensionar documentación:',
            en: 'To move systematically toward compliance or certification without bloated documentation:',
          },
        ],
        bullets: [
          {
            es: '1. Diagnóstico inicial (análisis de brechas) frente a ISO/IEC 27001:2022, guía del C.N.O. y Ley 1581.',
            en: '1. Baseline gap assessment against ISO/IEC 27001:2022, the C.N.O. guideline and Law 1581.',
          },
          {
            es: '2. Definición clara del alcance del SGSI, inventario de activos de información y metodología de valoración de riesgos.',
            en: '2. Clear ISMS scope definition, information asset inventory and risk assessment methodology.',
          },
          {
            es: '3. Declaración de Aplicabilidad (SoA) y despliegue priorizado de controles organizacionales, físicos y tecnológicos.',
            en: '3. Statement of Applicability (SoA) and prioritized rollout of organizational, physical and technological controls.',
          },
          {
            es: '4. Formación de auditores internos y sensibilización de líderes y equipos operativos.',
            en: '4. Internal auditor training and awareness across leadership and operational staff.',
          },
          {
            es: '5. Auditoría interna independiente antes de la auditoría de certificación o verificación regulatoria.',
            en: '5. Independent internal audit ahead of certification or regulatory verification.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: { es: '¿Pueden auditar un sistema integrado que incluya ISO 27001 junto con ISO 9001, 14001, 45001 o 55001?', en: 'Can you audit an integrated system combining ISO 27001 with ISO 9001, 14001, 45001 or 55001?' },
        a: {
          es: 'Sí. Tenemos experiencia ejecutando programas de auditoría interna integral que articulan seguridad de la información (ISO/IEC 27001) con sistemas HSEQ y gestión de activos.',
          en: 'Yes. We have experience executing integrated internal audit programs combining information security (ISO/IEC 27001) with HSEQ and asset management systems.',
        },
      },
      {
        q: { es: '¿Ofrecen evaluación de cumplimiento frente al Acuerdo C.N.O. 1960 de 2025?', en: 'Do you conduct compliance assessments against C.N.O. Agreement 1960 of 2025?' },
        a: {
          es: 'Sí. Nuestra línea de Seguridad de la información y ciberseguridad incluye diagnóstico, consultoría, auditoría interna y formación sobre ISO/IEC 27001:2022, el marco del C.N.O. y la Ley 1581 de protección de datos.',
          en: 'Yes. Our Information Security and Cybersecurity line includes gap diagnosis, consulting, internal auditing and training covering ISO/IEC 27001:2022, C.N.O. requirements and Law 1581 data protection.',
        },
      },
    ],
    cta: {
      title: { es: '¿Necesita diagnóstico, implementación o auditoría en ISO/IEC 27001:2022?', en: 'Need ISO/IEC 27001:2022 diagnosis, implementation or auditing?' },
      text: {
        es: 'Cuéntenos el alcance de su organización y si requiere alineación con ISO/IEC 27001:2022, la guía del C.N.O. o protección de datos (Ley 1581).',
        en: 'Tell us your organization’s scope and whether you need alignment with ISO/IEC 27001:2022, the C.N.O. guideline or Law 1581 data protection.',
      },
      formHeading: { es: 'Solicite cotización en seguridad de la información', en: 'Request an information security quote' },
      submitLabel: { es: 'Solicitar cotización ISO 27001', en: 'Request ISO 27001 quote' },
      whatsappText: 'Hola, leí la guía de ISO/IEC 27001:2022 y C.N.O. y quiero solicitar una cotización.',
    },
  },
]

export const findGuide = (slug: string) => guides.find((g) => g.slug === slug)
export const guidesForLine = (line: string) => guides.filter((g) => g.line === line)
