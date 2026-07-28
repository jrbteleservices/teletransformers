import '../styles/globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '../components/ui/ThemeProvider';
import Layout from '../components/layout/Layout';
import { SITE } from '../constants/site';

export const metadata: Metadata = {
  title: {
    default: SITE.title,
    template: `%s — ${SITE.shortName}`
  },
  description: SITE.description,
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.shortName,
    images: [
      {
        url: `${SITE.url}/og-default.png`,
        width: 1200,
        height: 630,
        alt: SITE.title
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: [`${SITE.url}/og-default.png`]
  },
  viewport: 'width=device-width, initial-scale=1',
  metadataBase: new URL(SITE.url)
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Layout>{children}</Layout>
        </ThemeProvider>
      </body>
    </html>
  );
}
