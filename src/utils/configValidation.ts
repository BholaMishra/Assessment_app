import type { LayoutConfig } from '../types';
export const supportedSectionTypes = [
  'hero_banner',
  'category_chips',
  'quick_actions',
  'service_grid',
  'doctor_carousel',
  'offer_strip',
] as const;
export function isSupportedSectionType(type: string): boolean {
  return (supportedSectionTypes as readonly string[]).includes(type);
}
export function validateLayoutConfig(value: unknown): value is LayoutConfig {
  if (!value || typeof value !== 'object') return false;
  const config = value as LayoutConfig;
  return (
    typeof config.version === 'number' &&
    typeof config.id === 'string' &&
    !!config.theme &&
    typeof config.theme.primary === 'string' &&
    Array.isArray(config.tabs) &&
    Array.isArray(config.sections) &&
    config.sections.every(
      section =>
        typeof section.id === 'string' &&
        typeof section.type === 'string' &&
        !!section.background,
    )
  );
}
