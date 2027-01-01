'use client';
import { useSyncExternalStore } from 'react';
import { langEffect } from './lang-effect';

export type Lang = 'ko' | 'en';

export function selectLang(lang: Lang) {
  localStorage.setItem('lang', lang);
  // browsers only send this event to other tabs; this tab needs it too
  window.dispatchEvent(new StorageEvent('storage', { key: 'lang' }));
}

function subscribe(onChange: () => void) {
  const update = () => {
    langEffect();
    onChange();
  };
  window.addEventListener('storage', update);
  return () => window.removeEventListener('storage', update);
}

export const useLang = () =>
  useSyncExternalStore<Lang>(
    subscribe,
    () => (localStorage.getItem('lang') === 'en' ? 'en' : 'ko'),
    () => 'ko' // the server can't know the choice
  );
