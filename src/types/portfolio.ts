import type { Lang } from '../config/site';

// Niveles del Marco Común Europeo de Referencia (MCER); 'native' = lengua materna
export type LanguageLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'native';

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  status?: 'current' | 'completed'; // 'current' = puesto actual (punto ámbar + etiqueta)
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status?: 'current' | 'completed';
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[]; // Categorías, ej: ['Web', 'Sistemas']
  tech: string[]; // Nombres que reconoce TechIcon, ej: ['Laravel', 'MySQL']
  repoUrl?: string;
  demoUrl?: string;
}

export interface PortfolioData {
  meta: {
    lang: Lang;
    titleSuffix: string;
  };
  profile: {
    name: string;
    role: string;
    bio: string;
    location: string;
    email: string;
    github?: string;
    linkedin?: string;
  };
  ui: {
    sections: {
      trajectory: string;
      about: string;
      skills: string;
      experience: string;
      education: string;
      projects: string;
      certificates: string;
    };
    copied: string;
    labels: {
      languages: string;
      softSkills: string;
      native: string;
      current: string;
      viewCredential: string;
      repository: string;
      liveDemo: string;
      emptyProjects: string;
      emptyProjectsLink: string;
      emptyCertificates: string;
      downloadCv: string;
      contact: string;
    };
    notFound: {
      title: string;
      message: string;
      back: string;
    };
    controls: {
      navigate: string;
      select: string;
      back: string;
    };
    a11y: {
      skipToContent: string;
      mainMenu: string;
      languageSwitcher: string;
      copyEmailTitle: string;
      githubProfile: string;
      linkedinProfile: string;
      photoAlt: string; // Se antepone al nombre: "Foto de Martín..."
    };
  };
  skills: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  languages: { name: string; level?: LanguageLevel; percent?: number }[]; // percent: 0-100, dibuja la barra
  softSkills: string[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
}