import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';

import { themeEffect } from './theme-effect';
import { langEffect } from './lang-effect';
import { Analytics } from './analytics';
import { Header } from './header';
import { Footer } from './footer';

export const metadata = {
  title: 'selfovercoming',
  description: 'Yumin Jung, Software Engineer.',
  openGraph: {
    title: 'selfovercoming',
    description: 'Yumin Jung, Software Engineer.',
    url: 'https://yumin.vercel.app',
    siteName: 'selfovercoming',
    images: ['/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@yumin_jung_',
    creator: '@yumin_jung_',
  },
  metadataBase: new URL('https://yumin.vercel.app'),
};

export const viewport = {
  themeColor: 'transparent',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning={true}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(${themeEffect.toString()})();(${langEffect.toString()})();`,
          }}
        />
      </head>

      <body className="dark:text-gray-100 max-w-2xl m-auto">
        <main className="p-6 pt-3 md:pt-6 min-h-screen">
          <Header />
          {children}
        </main>

        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
