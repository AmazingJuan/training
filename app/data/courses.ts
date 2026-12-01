/**
 * Training programmes. Source: brochures linked from the home page and
 * /cursos-y-formaciones/ (2025 editions); modules and hours checked against the
 * curricula in SharePoint (UEN Gestión del conocimiento / Malla Curricular:
 * asset management updated April 2026, sustainability 2025). Dates belong to the
 * 2025 edition; the site shows them as the last published cohort, never as upcoming.
 * Texts are bilingual (`Loc`); the programmes themselves are taught in Spanish.
 */

export interface Course {
  slug: string
  name: Loc
  summary: Loc
  /** Credentials awarded. */
  awards: Loc[]
  hours: number
  sessions: number
  mode: Loc
  schedule: Loc
  lastCohort: Loc
  audience: Loc[]
  modules: { title: Loc, goal: Loc, hours: number }[]
  /** Standard supplied to participants. */
  material: Loc
  /** Brochure of the last edition; none while the company prepares a new one (Acta MC7). */
  brochure?: string
  line?: string
  /** Search title (60 characters at most) and description, worded the way the program is searched. */
  seo: { title: Loc, description: Loc }
}

const brochures = '/docs/formacion'

const live = { es: 'Virtual, en directo (en español)', en: 'Online, live (taught in Spanish)' }

export const courses: Course[] = [
  {
    slug: 'diplomado-gestion-de-activos',
    name: { es: 'Diplomado en gestión de activos', en: 'Diploma program in asset management' },
    seo: {
      title: { es: 'Diplomado en gestión de activos ISO 55001:2024 virtual', en: 'ISO 55001:2024 asset management diploma, live online' },
      description: {
        es: 'Diplomado virtual en directo de 120 horas en gestión de activos, con certificación opcional de auditor líder ISO 55001:2024. Inscripciones abiertas.',
        en: 'Live online 120-hour diploma program in asset management, with optional ISO 55001:2024 lead auditor certification. Taught in Spanish.',
      },
    },
    summary: {
      es: 'Conocimientos, prácticas y herramientas metodológicas para implementar un sistema de gestión de activos en empresas intensivas en activos, con una segunda titulación opcional como auditor según ISO 55001.',
      en: 'Knowledge, practices and methodological tools for implementing an asset management system in asset-intensive organizations, with an optional second qualification as an ISO 55001 auditor.',
    },
    awards: [
      { es: 'Diplomado en gestión de activos', en: 'Diploma in asset management' },
      { es: 'Auditor líder ISO 55001:2024 (opcional)', en: 'ISO 55001:2024 lead auditor (optional)' },
    ],
    hours: 120,
    sessions: 30,
    mode: live,
    schedule: {
      es: 'Martes, miércoles y jueves de 6:00 p. m. a 10:00 p. m. y sábados de 8:00 a. m. a 12:00 m. (hora de Colombia)',
      en: 'Tuesdays, Wednesdays and Thursdays, 6:00 p.m. to 10:00 p.m., and Saturdays, 8:00 a.m. to 12:00 noon (Colombia time)',
    },
    lastCohort: { es: 'Cohorte 3, de abril a mayo de 2025', en: 'Cohort 3, April to May 2025' },
    audience: [
      { es: 'Gerentes, directores y coordinadores de gestión de activos', en: 'Asset management managers, directors and coordinators' },
      { es: 'Profesionales, tecnólogos y técnicos de áreas con uso intensivo de activos', en: 'Professionals, technologists and technicians in asset-intensive areas' },
      { es: 'Coordinadores de sistemas de gestión, líderes de proceso y auditores', en: 'Management system coordinators, process leaders and auditors' },
    ],
    modules: [
      { title: { es: 'Formulación del proyecto de implantación', en: 'Formulating the implementation project' }, goal: { es: 'Planificar la implantación de un sistema de gestión de activos.', en: 'Plan the implementation of an asset management system.' }, hours: 8 },
      { title: { es: 'Fundamentos de ISO 55001', en: 'ISO 55001 foundations' }, goal: { es: 'Comprender los conceptos y los requisitos generales de la norma.', en: 'Understand the standard’s concepts and general requirements.' }, hours: 20 },
      { title: { es: 'Planeación estratégica', en: 'Strategic planning' }, goal: { es: 'Elaborar el plan estratégico de gestión de activos (PEGA–SAMP).', en: 'Develop the strategic asset management plan (SAMP).' }, hours: 4 },
      { title: { es: 'Planeación táctica y operativa', en: 'Tactical and operational planning' }, goal: { es: 'Desplegar los objetivos estratégicos en los niveles táctico y operativo.', en: 'Cascade strategic objectives to the tactical and operational levels.' }, hours: 40 },
      { title: { es: 'Requisitos de la información', en: 'Information requirements' }, goal: { es: 'Asegurar la disponibilidad y la calidad de la información de los activos.', en: 'Ensure the availability and quality of asset information.' }, hours: 16 },
      { title: { es: 'Auditoría a sistemas de gestión de activos', en: 'Auditing asset management systems' }, goal: { es: 'Auditar según ISO 19011 e ISO/IEC 17021 y comprender la certificación de tercera parte.', en: 'Audit in accordance with ISO 19011 and ISO/IEC 17021, and understand third-party certification.' }, hours: 30 },
    ],
    material: { es: 'Norma ISO 55001:2024 original', en: 'Original copy of ISO 55001:2024' },
    brochure: `${brochures}/diplomado-gestion-de-activos-2025.pdf`,
    line: 'gestion-de-activos',
  },
  {
    slug: 'diplomado-sostenibilidad',
    name: { es: 'Diplomado en sostenibilidad', en: 'Diploma program in sustainability' },
    seo: {
      title: { es: 'Diplomado en sostenibilidad virtual con huella de carbono', en: 'Sustainability diploma with carbon footprint, live online' },
      description: {
        es: 'Diplomado virtual en directo de 94 horas: gestión ambiental, responsabilidad social, gobernanza y auditoría interna de huella de carbono ISO 14064-1.',
        en: 'Live online 94-hour diploma program: environmental management, social responsibility, governance and ISO 14064-1 carbon footprint internal audit.',
      },
    },
    summary: {
      es: 'Herramientas para implementar estrategias de sostenibilidad en las organizaciones: gestión ambiental, responsabilidad social, gobernanza y medición de la huella de carbono, con la competencia de auditor interno.',
      en: 'Tools for implementing sustainability strategies in organizations: environmental management, social responsibility, governance and carbon footprint measurement, with internal auditor competence.',
    },
    awards: [
      { es: 'Diplomado en sostenibilidad', en: 'Diploma in sustainability' },
      { es: 'Auditor interno en huella de carbono', en: 'Carbon footprint internal auditor' },
    ],
    hours: 94,
    sessions: 24,
    mode: live,
    schedule: {
      es: 'Martes, miércoles y jueves de 6:00 p. m. a 10:00 p. m. (hora de Colombia)',
      en: 'Tuesdays, Wednesdays and Thursdays, 6:00 p.m. to 10:00 p.m. (Colombia time)',
    },
    lastCohort: { es: 'Cohorte 1, de junio a julio de 2025', en: 'Cohort 1, June to July 2025' },
    audience: [
      { es: 'Gerentes, directores y coordinadores de sostenibilidad', en: 'Sustainability managers, directors and coordinators' },
      { es: 'Consultores, emprendedores y líderes de proyectos sostenibles', en: 'Consultants, entrepreneurs and sustainable project leaders' },
      { es: 'Coordinadores de sistemas de gestión, líderes de proceso y auditores', en: 'Management system coordinators, process leaders and auditors' },
    ],
    modules: [
      { title: { es: 'Fundamentos de sostenibilidad', en: 'Sustainability foundations' }, goal: { es: 'Comprender sus principios, su evolución y su impacto actual.', en: 'Understand its principles, its development and its current impact.' }, hours: 8 },
      { title: { es: 'Gestión ambiental y riesgos', en: 'Environmental management and risk' }, goal: { es: 'Identificar y gestionar los riesgos ambientales.', en: 'Identify and manage environmental risks.' }, hours: 12 },
      { title: { es: 'Responsabilidad social y gobernanza', en: 'Social responsibility and governance' }, goal: { es: 'Implementar prácticas éticas en la organización.', en: 'Implement ethical practices within the organization.' }, hours: 16 },
      { title: { es: 'Integración de la sostenibilidad', en: 'Integrating sustainability' }, goal: { es: 'Incorporarla en la cultura organizacional y en el modelo de negocio.', en: 'Embed it in the organizational culture and business model.' }, hours: 16 },
      { title: { es: 'Huella de carbono: cuantificación de GEI', en: 'Carbon footprint: GHG quantification' }, goal: { es: 'Aplicar metodologías de cuantificación de emisiones.', en: 'Apply emissions quantification methodologies.' }, hours: 20 },
      { title: { es: 'Auditoría interna de huella de carbono', en: 'Carbon footprint internal audit' }, goal: { es: 'Planificar y ejecutar auditorías según ISO 14064 y GTC 19011.', en: 'Plan and conduct audits in accordance with ISO 14064 and GTC 19011.' }, hours: 20 },
    ],
    material: { es: 'Norma ISO 14064-1 original', en: 'Original copy of ISO 14064-1' },
    line: 'hseq',
  },
]
