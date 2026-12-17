import type { PortfolioData } from '../types/portfolio';
import { commonProfile } from './common';

export const caData: PortfolioData = {
  meta: {
    lang: 'ca',
    titleSuffix: 'Portfoli',
  },
  profile: {
    ...commonProfile,
    role: 'Desenvolupador Web & Administrador de Sistemes',
    bio: "Perfil híbrid entre desenvolupament full-stack i administració de sistemes amb enfocament en ciberseguretat. Construeixo aplicacions web accessibles i mantinc infraestructures fiables.",
    location: 'Riudoms / Reus, Tarragona',
  },
  ui: {
    sections: {
      trajectory: 'Trajectòria',
      about: 'Perfil',
      skills: 'Stack Tècnic',
      experience: 'Experiència',
      education: 'Formació',
      languages: 'Idiomes & Aptituds',
      projects: 'Projectes',
      certificates: 'Certificacions',
    },
    filterAll: 'Tots',
    copied: 'Copiat!',
    labels: {
      languages: 'Idiomes',
      softSkills: 'Aptituds professionals',
      current: 'En curs',
      viewCredential: 'Veure credencial',
      repository: 'Repositori',
      liveDemo: 'Demo en viu',
      emptyProjects: 'Encara no hi ha projectes publicats aquí. Mentrestant, pots veure el meu codi a GitHub.',
      emptyProjectsLink: 'Veure GitHub',
      emptyCertificates: 'En preparació.',
      downloadCv: 'Descarregar CV',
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
      filterProjects: 'Filtra projectes',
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
  ],
  languages: [
    { name: 'Castellà' },
    { name: 'Català' },
    { name: 'Anglès' },
  ],
  softSkills: [
    'Resolució de problemes',
    'Pensament crític',
    'Atenció al detall',
    'Treball en equip',
  ],
  projects: [
    {
      id: 'portfolio',
      title: 'Portfoli Tècnic',
      description: 'Portfoli amb estil de menú de videojoc, navegable amb teclat, multilingüe (ES/CA/EN) i amb transicions entre seccions.',
      tags: ['Web', 'Frontend'],
      tech: ['Astro', 'TypeScript', 'Tailwind CSS'],
    },
  ],
  // EXEMPLE: substituir per un certificat real abans de publicar
  certificates: [
    {
      title: "Certificat d'exemple",
      issuer: 'Entitat emissora',
      date: '2026',
    },
  ],
};
