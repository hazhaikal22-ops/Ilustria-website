import { PageStyle } from '../types';

export function getSpacingClass(spacing: PageStyle['spacing'] | undefined): string {
  if (spacing === 'compact') return 'py-8 sm:py-11 px-5 sm:px-8';
  if (spacing === 'spacious') return 'py-20 sm:py-28 px-5 sm:px-8';
  return 'py-14 sm:py-20 px-5 sm:px-8';
}

export function getTextAlignClass(align: PageStyle['textAlign'] | undefined): string {
  if (align === 'center') return 'text-center items-center';
  if (align === 'right') return 'text-right items-end';
  return 'text-left items-start';
}

export function getHeadingColor(style: PageStyle | undefined): string {
  return style?.headingColor || 'var(--il-navy)';
}

export function getAccentColor(style: PageStyle | undefined, fallback = 'var(--il-red)'): string {
  return style?.accentColor || fallback;
}

export function getBodyTextColor(style: PageStyle | undefined): string {
  return style?.textColor || 'var(--il-text)';
}

export function getPageBgOverride(style: PageStyle | undefined): string | undefined {
  return style?.bgColor?.trim() || undefined;
}

export function orderSections(defaultOrder: string[], customOrder?: string[]): string[] {
  if (!customOrder || customOrder.length === 0) return defaultOrder;
  const valid = customOrder.filter((id) => defaultOrder.includes(id));
  const missing = defaultOrder.filter((id) => !valid.includes(id));
  return [...valid, ...missing];
}
