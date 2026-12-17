import type { PortfolioData } from '../types/portfolio';
import { commonProfile, languageLevels } from './common';

export const enData: PortfolioData = {
  meta: {
    lang: 'en',
    titleSuffix: 'Portfolio',
  },
  profile: {
    ...commonProfile,
    role: 'Web Developer & Systems Administrator',
    bio: 'Hybrid profile spanning full-stack development and systems administration, with a focus on cybersecurity. I build accessible web applications and maintain reliable infrastructure, driven by one clear goal: helping the people who use them.',
    location: 'Riudoms / Reus, Tarragona (Spain)',
  },
  ui: {
    sections: {
      trajectory: 'Career',
      about: 'Profile',
      skills: 'Tech Stack',
      experience: 'Experience',
      education: 'Education',
      projects: 'Projects',
      certificates: 'Certifications',
    },
    copied: 'Copied!',
    labels: {
      languages: 'Languages',
      softSkills: 'Soft skills',
      native: 'Native',
      current: 'In progress',
      viewCredential: 'View credential',
      repository: 'Repository',
      liveDemo: 'Live demo',
      emptyProjects: 'No projects published here yet. In the meantime, you can browse my code on GitHub.',
      emptyProjectsLink: 'View GitHub',
      emptyCertificates: 'Coming soon.',
      downloadCv: 'Download CV',
      contact: 'Contact',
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
        'Sales and tailored advice on computer components and equipment.',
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
    {
      degree: 'Educational Programme for Children and Young People with Academic Talent (PROENTA)',
      institution: 'Universidad de la Frontera',
      location: 'Chile',
      period: '2015 – 2021',
      status: 'completed',
    },
  ],
  languages: [
    { name: 'Spanish', ...languageLevels.es },
    { name: 'Catalan', ...languageLevels.ca },
    { name: 'English', ...languageLevels.en },
  ],
  softSkills: [
    'Problem solving',
    'Critical thinking',
    'Attention to detail',
    'Teamwork',
    'Assertive communication',
  ],
  projects: [
    {
      id: 'portfolio',
      title: 'Technical Portfolio',
      description: 'Video-game-menu style portfolio, keyboard navigable, multilingual (ES/CA/EN) and with transitions between sections.',
      tags: ['Web', 'Frontend'],
      tech: ['Astro', 'TypeScript', 'Tailwind CSS'],
    },
    // SAMPLE: fictional projects to review the tab's style; replace or remove before publishing
    {
      id: 'ejemplo-incidencias',
      title: 'Issue tracker',
      description: 'Web app to log and follow up technical issues, with user roles and a status dashboard.',
      tags: ['Web', 'Backend'],
      tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
      repoUrl: 'https://example.com',
      demoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-laboratorio',
      title: 'Secure network lab',
      description: 'Virtual environment with a Linux server, firewall and DNS/DHCP services to practise system hardening.',
      tags: ['Systems', 'Security'],
      tech: ['Linux', 'VirtualBox', 'Docker'],
      repoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-tienda',
      title: 'Test online store',
      description: 'Store with catalogue, cart and a payment gateway in test mode.',
      tags: ['Web', 'CMS'],
      tech: ['PrestaShop', 'PHP', 'MySQL'],
      demoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-backups',
      title: 'Automated backups',
      description: 'Script that schedules incremental backups, rotates old ones and sends an email if anything fails.',
      tags: ['Systems'],
      tech: ['Python', 'Linux'],
      repoUrl: 'https://example.com',
    },
    {
      id: 'ejemplo-aula',
      title: 'Virtual classroom',
      description: 'Installation and setup of a course platform with enrolments, grades and backups.',
      tags: ['Web', 'CMS'],
      tech: ['Moodle', 'PHP'],
    },
  ],
  // SAMPLE: fictional certificates to review the tab's style; replace or remove before publishing
  certificates: [
    { title: 'Cybersecurity fundamentals', issuer: 'Issuing body A', date: '2025', credentialUrl: 'https://example.com' },
    { title: 'Linux server administration', issuer: 'Issuing body B', date: '2025' },
    { title: 'Web development with JavaScript', issuer: 'Issuing body C', date: '2024', credentialUrl: 'https://example.com' },
    { title: 'Networking and TCP/IP protocols', issuer: 'Issuing body A', date: '2024', credentialUrl: 'https://example.com' },
    { title: 'Occupational risk prevention', issuer: 'Issuing body D', date: '2023' },
  ],
};
