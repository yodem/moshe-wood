'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLanguage = (newLocale: string) => {
    const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
    router.push(`/${newLocale}${pathWithoutLocale}`);
    router.refresh();
  };

  return (
    <div className="flex items-center gap-1 sm:gap-2 rounded-lg bg-stone-100 dark:bg-stone-800 p-1 border border-stone-200 dark:border-stone-700">
      <button
        onClick={() => switchLanguage('en')}
        className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
          locale === 'en'
            ? 'bg-stone-800 text-white dark:bg-stone-600'
            : 'text-black dark:text-white hover:bg-stone-200 dark:hover:bg-stone-700'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => switchLanguage('he')}
        className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
          locale === 'he'
            ? 'bg-stone-800 text-white dark:bg-stone-600'
            : 'text-black dark:text-white hover:bg-stone-200 dark:hover:bg-stone-700'
        }`}
      >
        עברית
      </button>
    </div>
  );
}