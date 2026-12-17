// Iconos de tecnologías en public/icons/tech/, detectados por nombre de archivo en build.
//
// Convención de nombres: el nombre de la tecnología en minúsculas y con guiones.
//   'Tailwind CSS'  → tailwind-css.svg
//   'IntelliJ IDEA' → intellij-idea.svg
// Logos con variante por tema: <nombre>-dark.svg (para tema oscuro) y <nombre>-light.svg (para tema claro).
//   'GitHub' → github-dark.svg + github-light.svg
//
// Para añadir una tecnología basta con dejar el .svg con ese nombre en la carpeta.

import { readdirSync } from 'node:fs';
import { join } from 'node:path';

export type TechIconSrc = { themed: true; dark: string; light: string } | { themed: false; src: string };

const BASE = '/icons/tech';
export const DEFAULT_ICON = `${BASE}/default.svg`;

const available = new Set(
  readdirSync(join(process.cwd(), 'public', 'icons', 'tech')).filter((file) => file.endsWith('.svg')),
);

export function techSlug(name: string): string {
  return name.toLowerCase().trim().replace(/\s+/g, '-');
}

// Devuelve el icono de una tecnología, o null si no tiene logo propio
export function getTechIcon(name: string): TechIconSrc | null {
  const slug = techSlug(name);
  if (slug === 'default') return null;
  if (available.has(`${slug}-dark.svg`) && available.has(`${slug}-light.svg`)) {
    return { themed: true, dark: `${BASE}/${slug}-dark.svg`, light: `${BASE}/${slug}-light.svg` };
  }
  return available.has(`${slug}.svg`) ? { themed: false, src: `${BASE}/${slug}.svg` } : null;
}
