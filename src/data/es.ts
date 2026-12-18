import type { PortfolioData } from '../types/portfolio';
import { commonProfile, languageLevels } from './common';

export const esData: PortfolioData = {
  meta: {
    lang: 'es',
    titleSuffix: 'Portafolio',
  },
  profile: {
    ...commonProfile,
    role: 'Desarrollador Web & Administrador de Sistemas',
    bio: 'Perfil híbrido entre desarrollo full-stack y administración de sistemas con enfoque en ciberseguridad. Construyo aplicaciones web accesibles y mantengo infraestructuras fiables, con una motivación clara: ayudar a las personas que las usan.',
    location: 'Riudoms / Reus, Tarragona',
  },
  ui: {
    sections: {
      trajectory: 'Trayectoria',
      about: 'Perfil',
      skills: 'Stack Técnico',
      experience: 'Experiencia',
      education: 'Formación',
      projects: 'Proyectos',
      certificates: 'Certificaciones',
    },
    copied: '¡Copiado!',
    labels: {
      languages: 'Idiomas',
      softSkills: 'Habilidades blandas',
      native: 'Nativo',
      current: 'En curso',
      viewCredential: 'Ver credencial',
      repository: 'Repositorio',
      liveDemo: 'Demo en vivo',
      emptyProjects: 'Todavía no hay proyectos publicados aquí. Mientras tanto, puedes ver mi código en GitHub.',
      emptyProjectsLink: 'Ver GitHub',
      emptyCertificates: 'En preparación.',
      downloadCv: 'Descargar CV',
      contact: 'Contacto',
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
        'Venta y asesoramiento personalizado sobre componentes y equipos informáticos.',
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
    {
      degree: 'Programa Educacional para Niños, Niñas y Jóvenes con Talentos Académicos (PROENTA)',
      institution: 'Universidad de la Frontera',
      location: 'Chile',
      period: '2015 – 2021',
      status: 'completed',
    },
  ],
  languages: [
    { name: 'Castellano', ...languageLevels.es },
    { name: 'Catalán', ...languageLevels.ca },
    { name: 'Inglés', ...languageLevels.en },
  ],
  softSkills: [
    'Resolución de problemas',
    'Pensamiento crítico',
    'Atención al detalle',
    'Trabajo en equipo',
    'Comunicación asertiva',
  ],
  projects: [
    {
      id: 'portfolio',
      title: 'Portafolio Técnico',
      description: 'Portafolio con estilo de menú de videojuego, navegable con teclado, multilingüe (ES/CA/EN) y con transiciones entre secciones.',
      tags: ['Web', 'Frontend'],
      tech: ['Astro', 'TypeScript', 'Tailwind CSS'],
    },
    // EJEMPLO: proyectos ficticios para revisar el estilo de la pestaña; sustituir o borrar antes de publicar
    {
      id: 'ejemplo-incidencias',
      title: 'Gestor de incidencias',
      description: 'Aplicación web para registrar y seguir incidencias técnicas, con roles de usuario y panel de estado.',
      tags: ['Web', 'Backend'],
      tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
      repoUrl: 'https://example.com',
      demoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-laboratorio',
      title: 'Laboratorio de red segura',
      description: 'Entorno virtual con servidor Linux, cortafuegos y servicios DNS/DHCP para practicar el bastionado de sistemas.',
      tags: ['Sistemas', 'Seguridad'],
      tech: ['Linux', 'VirtualBox', 'Docker'],
      repoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-tienda',
      title: 'Tienda online de prueba',
      description: 'Tienda con catálogo, carrito y pasarela de pago en modo de pruebas.',
      tags: ['Web', 'CMS'],
      tech: ['PrestaShop', 'PHP', 'MySQL'],
      demoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-backups',
      title: 'Copias de seguridad automáticas',
      description: 'Script que programa copias incrementales, rota las antiguas y avisa por correo si algo falla.',
      tags: ['Sistemas'],
      tech: ['Python', 'Linux'],
      repoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-aula',
      title: 'Aula virtual',
      description: 'Instalación y configuración de una plataforma de cursos con matrículas, calificaciones y copias de seguridad.',
      tags: ['Web', 'CMS'],
      tech: ['Moodle', 'PHP'],
    },
  ],
  // EJEMPLO: certificados ficticios para revisar el estilo de la pestaña; sustituir o borrar antes de publicar
  certificates: [
    { title: 'Fundamentos de ciberseguridad', issuer: 'Entidad emisora A', date: '2025', credentialUrl: 'https://example.com' },
    { title: 'Administración de servidores Linux', issuer: 'Entidad emisora B', date: '2025' },
    { title: 'Desarrollo web con JavaScript', issuer: 'Entidad emisora C', date: '2024', credentialUrl: 'https://example.com' },
    { title: 'Redes y protocolos TCP/IP', issuer: 'Entidad emisora A', date: '2024', credentialUrl: 'https://example.com' },
    { title: 'Prevención de riesgos laborales', issuer: 'Entidad emisora D', date: '2023' },
  ],
};
