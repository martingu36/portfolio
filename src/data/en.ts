import type { PortfolioData } from '../types/portfolio';
import { commonProfile } from './common';

export const enData: PortfolioData = {
  meta: {
    lang: 'en',
    titleSuffix: 'Portfolio',
  },
  profile: {
    ...commonProfile,
    role: 'Web Developer & Systems Administrator',
    bio: 'Hybrid profile spanning full-stack development and systems administration, with a focus on cybersecurity. I build accessible web applications and maintain reliable infrastructure.',
    location: 'Riudoms / Reus, Tarragona (Spain)',
  },
  ui: {
    sections: {
      trajectory: 'Career',
      about: 'Profile',
      skills: 'Tech Stack',
      experience: 'Experience',
      education: 'Education',
      languages: 'Languages & Skills',
      projects: 'Projects',
      certificates: 'Certifications',
    },
    filterAll: 'All',
    copied: 'Copied!',
    labels: {
      languages: 'Languages',
      softSkills: 'Professional skills',
      current: 'In progress',
      viewCredential: 'View credential',
      repository: 'Repository',
      liveDemo: 'Live demo',
      emptyProjects: 'No projects published here yet. In the meantime, you can browse my code on GitHub.',
      emptyProjectsLink: 'View GitHub',
      emptyCertificates: 'Coming soon.',
      downloadCv: 'Download CV',
    },
    notFound: {
      title: 'Section not found',
      message: "The page you're looking for doesn't exist or has moved.",
      back: 'Back to home',
    },
    controls: {
      navigate: 'Navigate',
      select: 'Select',
      back: 'Back to menu',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      mainMenu: 'Main menu',
      languageSwitcher: 'Language',
      filterProjects: 'Filter projects',
      copyEmailTitle: 'Copy email address',
      githubProfile: 'GitHub profile',
      linkedinProfile: 'LinkedIn profile',
      photoAlt: 'Photo of',
    },
  },
  skills: [
    {
      category: 'Languages',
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
      category: 'Databases',
      items: ['MySQL', 'Oracle', 'SQLite'],
    },
    {
      category: 'Systems & Security',
      items: ['Linux', 'Windows', 'Docker', 'VirtualBox'],
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'IntelliJ IDEA', 'Eclipse'],
    },
  ],
  experience: [
    {
      role: 'IT Technician',
      company: 'Pontsoft Dynamic.cat',
      location: 'Reus',
      period: 'Sep 2024 – Apr 2025',
      highlights: [
        'On-site and remote technical support for operating systems, software and networks.',
        'Deployment and configuration of corporate devices (Kit Digital programme).',
        'Custom hardware assembly, diagnostics and maintenance.',
      ],
    },
  ],
  education: [
    {
      degree: 'Higher VET Diploma in Web Application Development (CFGS DAW)',
      institution: 'INS Baix Camp',
      location: 'Reus',
      period: '2025 – Present',
      status: 'current',
    },
    {
      degree: 'Higher VET Diploma in Network Systems Administration, Cybersecurity profile (CFGS ASIR)',
      institution: 'INS Baix Camp',
      location: 'Reus',
      period: '2023 – 2025',
      status: 'completed',
    },
    {
      degree: 'Secondary Education and Science Baccalaureate',
      institution: 'Liceo Bicentenario de Temuco',
      location: 'Chile',
      period: '2016 – 2021',
      status: 'completed',
    },
  ],
  languages: [
    { name: 'Spanish' },
    { name: 'Catalan' },
    { name: 'English' },
  ],
  softSkills: [
    'Problem solving',
    'Critical thinking',
    'Attention to detail',
    'Teamwork',
  ],
  projects: [
    {
      id: 'portfolio',
      title: 'Technical Portfolio',
      description: 'Video-game-menu-style portfolio with keyboard navigation, three languages (ES/CA/EN) and transitions between sections.',
      tags: ['Web', 'Frontend'],
      tech: ['Astro', 'TypeScript', 'Tailwind CSS'],
    },
  ],
  // EXAMPLE: replace with a real certificate before publishing
  certificates: [
    {
      title: 'Sample certificate',
      issuer: 'Issuing organisation',
      date: '2026',
    },
  ],
};
