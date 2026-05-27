'use client';

import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import siteConfig from '@/config/site';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const nextLocale = e.target.value;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  const flags = {
    uz: '🇺🇿',
    ru: '🇷🇺',
    en: '🇬🇧',
  };

  return (
    <select
      value={locale}
      onChange={handleChange}
      disabled={isPending}
      className="appearance-none bg-transparent text-sm text-earth/70 hover:text-dark cursor-pointer pr-5 py-1 rounded outline-none transition-colors disabled:opacity-50"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%238B5E3C' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
        backgroundPosition: 'right 0 center',
        backgroundSize: '16px 16px',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {siteConfig.localeLabels && Object.entries(siteConfig.localeLabels).map(([code, label]) => (
        <option key={code} value={code}>
          {flags[code] || ''} {label}
        </option>
      ))}
    </select>
  );
}
