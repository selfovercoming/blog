'use client';

import React from 'react';
import { useEffect, useRef } from 'react';
import { themeEffect } from '@/app/theme-effect';
import { useLang } from '@/app/lang';

export default function Comments() {
  const ref = useRef<HTMLDivElement>(null);
  const lang = useLang();

  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('src', 'https://giscus.app/client.js');
    script.setAttribute('data-repo', 'selfovercoming/blog');
    script.setAttribute('data-repo-id', 'R_kgDONLudmQ');
    script.setAttribute('data-category', 'General');
    script.setAttribute('data-category-id', 'DIC_kwDONLudmc4CkFWi');
    script.setAttribute('data-mapping', 'pathname');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'bottom');
    script.setAttribute('data-lang', document.documentElement.lang);
    script.setAttribute('data-loading', 'lazy');
    script.setAttribute('crossorigin', 'anonymous');

    script.setAttribute('data-theme', themeEffect());

    try {
      ref.current?.appendChild(script);
    } catch (error) {
      console.error('Error while rendering giscus widget.', error);
    }
  }, []);

  const configureGiscus = (config: { theme?: string; lang?: string }) => {
    const iframe = document.querySelector<HTMLIFrameElement>(
      'iframe.giscus-frame'
    );
    iframe?.contentWindow?.postMessage(
      {
        giscus: {
          setConfig: config,
        },
      },
      'https://giscus.app'
    );
  };

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'theme') configureGiscus({ theme: themeEffect() });
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => configureGiscus({ lang }), [lang]);

  return <div ref={ref}></div>;
}
