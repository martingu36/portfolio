import type { PortfolioData } from '../types/portfolio';
import { commonProfile, languageLevels } from './common';

export const caData: PortfolioData = {
  meta: {
    lang: 'ca',
    titleSuffix: 'Portfoli',
  },
  profile: {
    ...commonProfile,
    role: 'Desenvolupador Web & Administrador de Sistemes',
    bio: "Perfil híbrid entre desenvolupament full-stack i administració de sistemes amb enfocament en ciberseguretat. Construeixo aplicacions web accessibles i mantinc infraestructures fiables, amb una motivació clara: ajudar les persones que les fan servir.",
    location: 'Riudoms / Reus, Tarragona',
  },
  ui: {
    sections: {
      trajectory: 'Trajectòria',
      about: 'Perfil',
      skills: 'Stack Tècnic',
      experience: 'Experiència',
      education: 'Formació',
      projects: 'Projectes',
      certificates: 'Certificacions',
    },
    copied: 'Copiat!',
    labels: {
      languages: 'Idiomes',
      softSkills: 'Habilitats toves',
      native: 'Natiu',
      current: 'En curs',
      viewCredential: 'Veure credencial',
      repository: 'Repositori',
      liveDemo: 'Demo en viu',
      emptyProjects: 'Encara no hi ha projectes publicats aquí. Mentrestant, pots veure el meu codi a GitHub.',
      emptyProjectsLink: 'Veure GitHub',
      emptyCertificates: 'En preparació.',
      downloadCv: 'Descarregar CV',
      contact: 'Contacte',
    },
    notFound: {
      title: 'Secció no trobada',
      message: "La pàgina que cerques no existeix o ha canviat de lloc.",
      back: "Tornar a l'inici",
    },
    controls: {
      navigate: 'Navegar',
      select: 'Seleccionar',
      back: 'Tornar al menú',
    },
    a11y: {
      skipToContent: 'Salta al contingut principal',
      mainMenu: 'Menú principal',
      languageSwitcher: 'Idioma',
      copyEmailTitle: "Copia l'adreça de correu",
      githubProfile: 'Perfil de GitHub',
      linkedinProfile: 'Perfil de LinkedIn',
      photoAlt: 'Foto de',
    },
  },
  skills: [
    {
      category: 'Llenguatges',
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
      category: 'Bases de Dades',
      items: ['MySQL', 'Oracle', 'SQLite'],
    },
    {
      category: 'Sistemes & Seguretat',
      items: ['Linux', 'Windows', 'Docker', 'VirtualBox'],
    },
    {
      category: 'Eines',
      items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'IntelliJ IDEA', 'Eclipse'],
    },
  ],
  experience: [
    {
      role: 'Tècnic Informàtic',
      company: 'Pontsoft Dynamic.cat',
      location: 'Reus',
      period: 'Set. 2024 – Abr. 2025',
      highlights: [
        'Suport tècnic presencial i remot en sistemes operatius, programari i xarxes.',
        "Desplegament i configuració d'equips corporatius (programa Kit Digital).",
        'Muntatge, diagnòstic i manteniment de maquinari a mida.',
        'Venda i assessorament personalitzat sobre components i equips informàtics.',
      ],
    },
  ],
  education: [
    {
      degree: "CFGS Desenvolupament d'Aplicacions Web",
      institution: 'INS Baix Camp',
      location: 'Reus',
      period: '2025 – Actualitat',
      status: 'current',
    },
    {
      degree: 'CFGS Administració de Sistemes Informàtics en Xarxa (Ciberseguretat)',
      institution: 'INS Baix Camp',
      location: 'Reus',
      period: '2023 – 2025',
      status: 'completed',
    },
    {
      degree: 'Educació Obligatòria i Batxillerat Científic',
      institution: 'Liceo Bicentenario de Temuco',
      location: 'Xile',
      period: '2016 – 2021',
      status: 'completed',
    },
    {
      degree: 'Programa Educatiu per a Infants i Joves amb Talents Acadèmics (PROENTA)',
      institution: 'Universidad de la Frontera',
      location: 'Xile',
      period: '2015 – 2021',
      status: 'completed',
    },
  ],
  languages: [
    { name: 'Castellà', ...languageLevels.es },
    { name: 'Català', ...languageLevels.ca },
    { name: 'Anglès', ...languageLevels.en },
  ],
  softSkills: [
    'Resolució de problemes',
    'Pensament crític',
    'Atenció al detall',
    'Treball en equip',
    'Comunicació assertiva',
  ],
  projects: [
    {
      id: 'portfolio',
      title: 'Portfoli Tècnic',
      description: 'Portfoli amb estil de menú de videojoc, navegable amb teclat, multilingüe (ES/CA/EN) i amb transicions entre seccions.',
      tags: ['Web', 'Frontend'],
      tech: ['Astro', 'TypeScript', 'Tailwind CSS'],
    },
    // EXEMPLE: projectes ficticis per revisar l'estil de la pestanya; substituir o esborrar abans de publicar
    {
      id: 'ejemplo-incidencias',
      title: "Gestor d'incidències",
      description: "Aplicació web per registrar i seguir incidències tècniques, amb rols d'usuari i tauler d'estat.",
      tags: ['Web', 'Backend'],
      tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
      repoUrl: 'https://example.com',
      demoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-laboratorio',
      title: 'Laboratori de xarxa segura',
      description: 'Entorn virtual amb servidor Linux, tallafoc i serveis DNS/DHCP per practicar el bastionament de sistemes.',
      tags: ['Sistemes', 'Seguretat'],
      tech: ['Linux', 'VirtualBox', 'Docker'],
      repoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-tienda',
      title: 'Botiga en línia de prova',
      description: 'Botiga amb catàleg, cistella i passarel·la de pagament en mode de proves.',
      tags: ['Web', 'CMS'],
      tech: ['PrestaShop', 'PHP', 'MySQL'],
      demoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-backups',
      title: 'Còpies de seguretat automàtiques',
      description: 'Script que programa còpies incrementals, rota les antigues i avisa per correu si alguna cosa falla.',
      tags: ['Sistemes'],
      tech: ['Python', 'Linux'],
      repoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-aula',
      title: 'Aula virtual',
      description: 'Instal·lació i configuració d’una plataforma de cursos amb matrícules, qualificacions i còpies de seguretat.',
      tags: ['Web', 'CMS'],
      tech: ['Moodle', 'PHP'],
    },
  ],
  // EXEMPLE: certificats ficticis per revisar l'estil de la pestanya; substituir o esborrar abans de publicar
  certificates: [
    { title: 'Fonaments de ciberseguretat', issuer: 'Entitat emissora A', date: '2025', credentialUrl: 'https://example.com' },
    { title: 'Administració de servidors Linux', issuer: 'Entitat emissora B', date: '2025' },
    { title: 'Desenvolupament web amb JavaScript', issuer: 'Entitat emissora C', date: '2024', credentialUrl: 'https://example.com' },
    { title: 'Xarxes i protocols TCP/IP', issuer: 'Entitat emissora A', date: '2024', credentialUrl: 'https://example.com' },
    { title: 'Prevenció de riscos laborals', issuer: 'Entitat emissora D', date: '2023' },
  ],
};
