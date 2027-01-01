'use client';
import { usePathname } from 'next/navigation';
import { Icon, Menu } from './menu';
import { selectLang, useLang } from './lang';

const items = [
  { id: 'ko' as const, label: '한국어' },
  { id: 'en' as const, label: 'English' },
];

export function LangToggle() {
  const lang = useLang();

  // these pages have their own language links
  if (usePathname().startsWith('/forerunner')) return null;

  return (
    <Menu
      label={lang === 'en' ? 'Language: English' : '언어: 한국어'}
      icon={
        <Icon>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
        </Icon>
      }
      items={items}
      selectedId={lang}
      onSelect={selectLang}
    />
  );
}
