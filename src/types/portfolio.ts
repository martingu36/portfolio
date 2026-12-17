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
  tags: string[]; // Ej: ['Web', 'Backend', 'Sistemas']
  tech: string[]; // Ej: ['Laravel', 'MySQL', 'Tailwind']
  repoUrl?: string;
  demoUrl?: string;
}

export interface PortfolioData {
  meta: {
    lang: string; // Código BCP 47 para <html lang>, ej: 'es', 'ca', 'en'
    titleSuffix: string;
  };
  profile: {
    name: string;
    role: string;
    bio: string;
    location: string;
    availability: string;
    email: string;
    phone?: string;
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
      languages: string;
      projects: string;
      certificates: string;
      contact: string;
    };
    filterAll: string;
    copyEmail: string;
    copied: string;
    labels: {
      languages: string;
      softSkills: string;
      current: string;
      viewCredential: string;
      repository: string;
      liveDemo: string;
    };
    controls: {
      navigate: string;
      select: string;
      back: string;
    };
    a11y: {
      skipToContent: string;
      mainMenu: string;
      filterProjects: string;
      copyEmailTitle: string;
      githubProfile: string;
      linkedinProfile: string;
      phone: string;
      photoAlt: string; // Se antepone al nombre: "Foto de Martín..."
    };
  };
  skills: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  languages: { name: string; level?: string }[];
  softSkills: string[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
}