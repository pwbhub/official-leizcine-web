import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  title: 'LeizCine™ — See beyond the ordinary.',
  description: 'A creative camera for Android. Explore stills, cinematic video, LOG, RAW, and LeizCine QA previews.',
  icons: { icon: '/assets/img/2026-12/favicon.png', apple: '/assets/img/2026-12/favicon.png' },
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    title: 'LeizCine™ — See beyond the ordinary.',
    description: 'For the moments in between.',
    ...(siteUrl ? { images: ['/assets/img/2026-12/product-land-709.webp'] } : {}),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><head>
    <meta name="theme-color" content="#090909" />
    {['tokens', 'base', 'components', 'sections', 'guide', 'leizcine-frost', 'leizcine-official', 'official-2026', 'next-refresh'].map(name => <link key={name} rel="stylesheet" href={`/assets/css/${name}.css`} />)}
  </head><body>{children}</body></html>;
}
