import type { PortfolioData } from '../types/portfolio';
import { commonProfile } from './common';

export const esData: PortfolioData = {
  meta: {
    lang: 'es',
    titleSuffix: 'Portfolio',
  },
  profile: {
    ...commonProfile,
    role: 'Desarrollador Web & Administrador de Sistemas',
    bio: 'Perfil híbrido entre desarrollo full-stack y administración de sistemas con enfoque en ciberseguridad. Construyo aplicaciones web accesibles y mantengo infraestructuras fiables.',
    location: 'Riudoms / Reus, Tarragona',
  },
  ui: {
    sections: {
      trajectory: 'Trayectoria',
      about: 'Perfil',
      skills: 'Stack Técnico',
      experience: 'Experiencia',
      education: 'Formación',
      languages: 'Idiomas & Aptitudes',
      projects: 'Proyectos',
      certificates: 'Certificaciones',
    },
    filterAll: 'Todos',
    copied: '¡Copiado!',
    labels: {
      languages: 'Idiomas',
      softSkills: 'Aptitudes profesionales',
      current: 'En curso',
      viewCredential: 'Ver credencial',
      repository: 'Repositorio',
      liveDemo: 'Demo en vivo',
      emptyProjects: 'Todavía no hay proyectos publicados aquí. Mientras tanto, puedes ver mi código en GitHub.',
      emptyProjectsLink: 'Ver GitHub',
      emptyCertificates: 'En preparación.',
      downloadCv: 'Descargar CV',
    },
    notFound: {
      title: 'Sección no encontrada',
      message: 'La página que buscas no existe o ha cambiado de sitio.',
      back: 'Volver al inicio',
    },
    controls: {
      navigate: 'Navegar',
      select: 'Seleccionar',
      back: 'Volver al menú',
    },
    a11y: {
      skipToContent: 'Saltar al contenido principal',
      mainMenu: 'Menú principal',
      languageSwitcher: 'Idioma',
      filterProjects: 'Filtrar proyectos',
      copyEmailTitle: 'Copiar dirección de correo',
      githubProfile: 'Perfil de GitHub',
      linkedinProfile: 'Perfil de LinkedIn',
      photoAlt: 'Foto de',
    },
  },
  skills: [
    {
      category: 'Lenguajes',
      items: ['Java', 'Python', 'PHP', 'JavaScript'],
    },
    {
      category: 'Frontend',
      items: ['HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      category: 'Backend & CMS',
      items: ['Laravel', 'WordPress', 'PrestaShop', 'Moodle'],
    },
    {
      category: 'Bases de Datos',
      items: ['MySQL', 'Oracle', 'SQLite'],
    },
    {
      category: 'Sistemas & Seguridad',
      items: ['Linux', 'Windows', 'Docker', 'VirtualBox'],
    },
    {
      category: 'Herramientas',
      items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'IntelliJ IDEA', 'Eclipse'],
    },
  ],
  experience: [
    {
      role: 'Técnico Informático',
      company: 'Pontsoft Dynamic.cat',
      location: 'Reus',
      period: 'Sep. 2024 – Abr. 2025',
      highlights: [
        'Soporte técnico presencial y remoto en sistemas operativos, software y redes.',
        'Despliegue y configuración de equipos corporativos (programa Kit Digital).',
        'Montaje, diagnóstico y mantenimiento de hardware a medida.',
      ],
    },
  ],
  education: [
    {
      degree: 'CFGS Desarrollo de Aplicaciones Web',
      institution: 'INS Baix Camp',
      location: 'Reus',
      period: '2025 – Actualidad',
      status: 'current',
    },
    {
      degree: 'CFGS Administración de Sistemas Informáticos en Redes (Ciberseguridad)',
      institution: 'INS Baix Camp',
      location: 'Reus',
      period: '2023 – 2025',
      status: 'completed',
    },
    {
      degree: 'Educación Obligatoria y Bachillerato Científico',
      institution: 'Liceo Bicentenario de Temuco',
      location: 'Chile',
      period: '2016 – 2021',
      status: 'completed',
    },
  ],
  languages: [
    { name: 'Castellano' },
    { name: 'Catalán' },
    { name: 'Inglés' },
  ],
  softSkills: [
    'Resolución de problemas',
    'Pensamiento crítico',
    'Atención al detalle',
    'Trabajo en equipo',
  ],
  projects: [
    {
      id: 'portfolio',
      title: 'Portafolio Técnico',
      description: 'Portafolio con estilo de menú de videojuego, navegable con teclado, multilingüe (ES/CA/EN) y con transiciones entre secciones.',
      tags: ['Web', 'Frontend'],
      tech: ['Astro', 'TypeScript', 'Tailwind CSS'],
    },
  ],
  // EJEMPLO: sustituir por un certificado real antes de publicar
  certificates: [
    {
      title: 'Certificado de ejemplo',
      issuer: 'Entidad emisora',
      date: '2026',
    },
  ],
};
