import type { Lang } from '../config/site';
import type { PortfolioData } from '../types/portfolio';
import { esData } from './es';
import { caData } from './ca';
import { enData } from './en';

export const dictionaries: Record<Lang, PortfolioData> = {
  es: esData,
  ca: caData,
  en: enData,
};
