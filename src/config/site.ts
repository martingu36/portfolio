export const languages = ['es', 'ca', 'en'] as const;
export type Lang = (typeof languages)[number];

export const siteConfig = {
  features: {
    showProjects: true,
    showCertificates: true,
    showPhoto: false, // Requiere /public/avatar.jpg
  },
  defaultLang: 'es' as Lang,
  // Nombre de cada idioma en su propia lengua (selector de idioma)
  langNames: {
    es: 'Español',
    ca: 'Català',
    en: 'English',
  } satisfies Record<Lang, string>,
};
