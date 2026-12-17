import type { PortfolioData } from '../types/portfolio';

export const esData: PortfolioData = {
  meta: {
    lang: 'es',
    titleSuffix: 'Portfolio',
  },
  profile: {
    name: 'Martín Arriagada Curihual',
    role: 'Desarrollador Web & Administrador de Sistemas',
    bio: 'Perfil híbrido entre desarrollo full-stack y administración de sistemas con enfoque en ciberseguridad. Construyo aplicaciones web accesibles y mantengo infraestructuras fiables.',
    location: 'Riudoms / Reus, Tarragona',
    availability: 'Disponible para nuevos retos',
    email: 'm.arriagada.curihual@gmail.com',
    phone: '+34 679 62 66 50',
    github: 'https://github.com/martingu36', // Sustituye por tu usuario real
    linkedin: 'https://linkedin.com/in/martinarriagada', // Sustituye por tu perfil real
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
      contact: 'Contacto',
    },
    filterAll: 'Todos',
    copyEmail: 'Copiar email',
    copied: '¡Copiado!',
    labels: {
      languages: 'Idiomas',
      softSkills: 'Aptitudes profesionales',
      current: 'En curso',
      viewCredential: 'Ver credencial',
      repository: 'Repositorio',
      liveDemo: 'Demo en vivo',
    },
    controls: {
      navigate: 'Navegar',
      select: 'Seleccionar',
      back: 'Volver al menú',
    },
    a11y: {
      skipToContent: 'Saltar al contenido principal',
      mainMenu: 'Menú principal',
      filterProjects: 'Filtrar proyectos',
      copyEmailTitle: 'Copiar dirección de correo',
      githubProfile: 'Perfil de GitHub',
      linkedinProfile: 'Perfil de LinkedIn',
      phone: 'Teléfono de contacto',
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
      items: ['HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'WCAG'],
    },
    {
      category: 'Backend & CMS',
      items: ['Laravel', 'APIs REST', 'WordPress', 'PrestaShop', 'Moodle'],
    },
    {
      category: 'Bases de Datos',
      items: ['MySQL', 'Oracle', 'SQLite'],
    },
    {
      category: 'Sistemas & Seguridad',
      items: ['Linux', 'Windows', 'Docker', 'VirtualBox', 'Firewalls', 'Redes (DNS/DHCP)'],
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
  // Dejamos uno de muestra para probar el filtro cuando actives showProjects: true
  projects: [
    {
      id: 'proyecto-ejemplo-1',
      title: 'Portafolio Técnico Modular',
      description: 'Arquitectura web estática construida con diseño Bento Grid, tipado estricto y filtrado dinámico.',
      tags: ['Web', 'Frontend'],
      tech: ['Astro', 'TypeScript', 'Tailwind CSS'],
      repoUrl: 'https://github.com/',
    },
  ],
  certificates: [],
};