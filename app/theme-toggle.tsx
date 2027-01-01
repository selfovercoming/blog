'use client';
import { useSyncExternalStore } from 'react';
import { Icon, Menu } from './menu';
import { useLang } from './lang';
import { themeEffect } from './theme-effect';

const themes = [
  { id: 'system', ko: '시스템 설정', en: 'System', Icon: MonitorIcon },
  { id: 'light', ko: '라이트 모드', en: 'Light', Icon: SunIcon },
  { id: 'dark', ko: '다크 모드', en: 'Dark', Icon: MoonIcon },
];

function select(theme: string) {
  // no stored theme means following the OS, which is what first visits get
  if (theme === 'system') {
    localStorage.removeItem('theme');
  } else {
    localStorage.setItem('theme', theme);
  }

  // browsers only send this event to other tabs; this tab needs it too
  window.dispatchEvent(new StorageEvent('storage', { key: 'theme' }));
}

function subscribe(onChange: () => void) {
  const update = () => {
    themeEffect();
    onChange();
  };
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', update);
  window.addEventListener('storage', update);
  return () => {
    media.removeEventListener('change', update);
    window.removeEventListener('storage', update);
  };
}

export function ThemeToggle() {
  const lang = useLang();
  const selectedId = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem('theme') ?? 'system',
    () => 'system' // the server can't know the choice
  );
  const selected = themes.find(({ id }) => id === selectedId) ?? themes[0];

  return (
    <Menu
      label={`${lang === 'en' ? 'Theme' : '화면 테마'}: ${selected[lang]}`}
      icon={<selected.Icon />}
      items={themes.map(({ id, Icon, ...labels }) => ({
        id,
        label: labels[lang],
        icon: <Icon />,
      }))}
      selectedId={selected.id}
      onSelect={select}
    />
  );
}

// icon shapes from Lucide (ISC license)
function MonitorIcon() {
  return (
    <Icon>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </Icon>
  );
}

function SunIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </Icon>
  );
}

function MoonIcon() {
  return (
    <Icon>
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
    </Icon>
  );
}
