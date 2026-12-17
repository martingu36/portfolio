// CV descargable: public/cv/cv-<idioma>.pdf (ej: cv-es.pdf, cv-ca.pdf, cv-en.pdf).
// Si no existe el del idioma actual se usa el del idioma por defecto; si no hay ninguno, el botón no se muestra.

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { siteConfig, type Lang } from '../config/site';

export function getCvHref(lang: Lang): string | null {
  for (const l of [lang, siteConfig.defaultLang]) {
    if (existsSync(join(process.cwd(), 'public', 'cv', `cv-${l}.pdf`))) return `/cv/cv-${l}.pdf`;
  }
  return null;
}
