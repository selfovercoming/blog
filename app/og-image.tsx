import { ImageResponse } from 'next/og';
import { readFileSync } from 'fs';
import { join } from 'path';

const inter500 = readFileSync(
  join(process.cwd(), 'fonts', 'inter-latin-500-normal.woff')
);

export function ogImage(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div tw="flex flex-col justify-end h-full w-full p-20 bg-white">
        <div tw="text-8xl" style={{ color: '#1d2024' }}>
          {title}
        </div>
        <div tw="mt-6 text-4xl" style={{ color: '#6b727c' }}>
          {subtitle}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'Inter', data: inter500 }],
    }
  );
}
