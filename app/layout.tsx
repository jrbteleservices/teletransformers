import '../styles/globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '../components/ui/ThemeProvider';
import Layout from '../components/layout/Layout';
import { SITE } from '../constants/site';

// Fonts
import { Space_Grotesk, Inter, IBM_Plex_Mono } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap'
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap'
});

const ibmPlex = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap'
});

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
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlex.variable}`}>
      <body>
        <ThemeProvider>
          <Layout>{children}</Layout>
        </ThemeProvider>
      </body>
    </html>
  );
}
