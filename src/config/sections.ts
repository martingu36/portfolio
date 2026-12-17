import { siteConfig, type Lang } from './site';

export type SectionId = 'about' | 'trajectory' | 'skills' | 'languages' | 'projects' | 'certificates';

export interface SectionDef {
  id: SectionId;
  slugs: Record<Lang, string>; // '' = portada del idioma
}

// Orden del menú principal y rutas públicas de cada idioma
const allSections: SectionDef[] = [
  { id: 'about', slugs: { es: '', ca: '', en: '' } },
  { id: 'trajectory', slugs: { es: 'trayectoria', ca: 'trajectoria', en: 'career' } },
  { id: 'skills', slugs: { es: 'stack', ca: 'stack', en: 'stack' } },
  { id: 'languages', slugs: { es: 'idiomas', ca: 'idiomes', en: 'languages' } },
  { id: 'projects', slugs: { es: 'proyectos', ca: 'projectes', en: 'projects' } },
  { id: 'certificates', slugs: { es: 'certificaciones', ca: 'certificacions', en: 'certifications' } },
];

// Secciones visibles según feature flags (sin datos, la sección muestra un estado vacío)
export function getEnabledSections(): SectionDef[] {
  const { features } = siteConfig;
  return allSections.filter((s) => {
    if (s.id === 'projects') return features.showProjects;
    if (s.id === 'certificates') return features.showCertificates;
    return true;
  });
}

// Ruta relativa (sin barra inicial) de una sección; '' para la portada del idioma por defecto
export function sectionPath(id: SectionId, lang: Lang): string {
  const slug = allSections.find((s) => s.id === id)?.slugs[lang] ?? '';
  const prefix = lang === siteConfig.defaultLang ? '' : lang;
  return [prefix, slug].filter(Boolean).join('/');
}

export function sectionHref(id: SectionId, lang: Lang): string {
  return `/${sectionPath(id, lang)}`;
}
