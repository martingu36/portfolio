import type { PortfolioData } from '../types/portfolio';
import { siteConfig } from './site';

export type SectionId = 'about' | 'trajectory' | 'skills' | 'languages' | 'projects' | 'certificates';

export interface SectionDef {
  id: SectionId;
  slug: string; // '' = portada (/)
}

// Orden del menú principal. Los slugs son las rutas públicas.
const allSections: SectionDef[] = [
  { id: 'about', slug: '' },
  { id: 'trajectory', slug: 'trayectoria' },
  { id: 'skills', slug: 'stack' },
  { id: 'languages', slug: 'idiomas' },
  { id: 'projects', slug: 'proyectos' },
  { id: 'certificates', slug: 'certificaciones' },
];

// Devuelve solo las secciones visibles según feature flags y datos disponibles
export function getEnabledSections(data: PortfolioData): SectionDef[] {
  const { features } = siteConfig;
  return allSections.filter((s) => {
    if (s.id === 'projects') return features.showProjects && data.projects.length > 0;
    if (s.id === 'certificates') return features.showCertificates && data.certificates.length > 0;
    return true;
  });
}

export function sectionHref(section: SectionDef): string {
  return section.slug ? `/${section.slug}` : '/';
}
