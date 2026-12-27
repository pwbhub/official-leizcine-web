import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { BASE_PATH, SITE_ORIGIN, assetPath } from './site-path';

const siteUrl = SITE_ORIGIN;
export const metadata: Metadata = {
  title: 'LeizCine™ — See beyond the ordinary.',
  description: 'A creative camera for Android. Explore stills, cinematic video, LOG, RAW, and LeizCine QA previews.',
  icons: { icon: assetPath('/assets/img/2026-12/leizcine-splash-logo.png'), apple: assetPath('/assets/img/2026-12/leizcine-splash-logo.png') },
  metadataBase: new URL(siteUrl),
  alternates: { canonical: `${BASE_PATH}/` },
  openGraph: {
    title: 'LeizCine™ — See beyond the ordinary.',
    description: 'For the moments in between.',
    images: [assetPath('/assets/img/2026-12/product-land-709.webp')],
    url: `${BASE_PATH}/`,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><head>
    <meta name="theme-color" content="#090909" />
    {['tokens', 'base', 'components', 'sections', 'guide', 'leizcine-frost', 'leizcine-official', 'official-2026', 'next-refresh'].map(name => <link key={name} rel="stylesheet" href={assetPath(`/assets/css/${name}.css`) + (name === 'next-refresh' ? '?v=20261227-responsive3' : '')} />)}
  </head><body>{children}</body></html>;
}
