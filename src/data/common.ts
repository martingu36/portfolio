import type { LanguageLevel } from '../types/portfolio';

// Datos que no cambian entre idiomas
export const commonProfile = {
  name: 'Martín Arriagada Curihual',
  email: 'm.arriagada.curihual@gmail.com',
  github: 'https://github.com/martingu36',
  linkedin: 'https://linkedin.com/in/martinarriagada',
};

// Nivel de cada idioma: porcentaje (0-100) para la barra y nivel MCER ('native' = lengua materna)
export const languageLevels = {
  es: { percent: 100, level: 'native' },
  ca: { percent: 70, level: 'B2' },
  en: { percent: 80, level: 'C1' },
} as const satisfies Record<string, { percent: number; level: LanguageLevel }>;
