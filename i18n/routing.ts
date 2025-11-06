export const locales = ['en', 'he'] as const;
export type Locale = (typeof locales)[number];

export const routing = {
  locales,
  defaultLocale: 'he' as const,
  localePrefix: 'always' as const,
};
