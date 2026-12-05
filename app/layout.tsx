import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const chakraPetch = localFont({
  src: [
    { path: './fonts/chakra-petch-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/chakra-petch-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = localFont({
  src: './fonts/plus-jakarta-sans-variable.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-variable.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#050510',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'AXIOM-7: Guardian of Truth | PIXELVERSE-9',
  description:
    'Offline-compatible 3D spatial action-adventure game set in PIXELVERSE-9 with Rust/WASM physics & truth kernel, SQL relational engine, and D3.js telemetry studio.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'AXIOM-7',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'AXIOM-7: Guardian of Truth | PIXELVERSE-9',
    description:
      'Offline-compatible 3D spatial action-adventure game set in PIXELVERSE-9 with Rust/WASM physics & truth kernel, SQL relational engine, and D3.js telemetry studio.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AXIOM-7: Guardian of Truth | PIXELVERSE-9',
    description:
      'Offline-compatible 3D spatial action-adventure game set in PIXELVERSE-9 with Rust/WASM physics & truth kernel, SQL relational engine, and D3.js telemetry studio.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${chakraPetch.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#050510] text-white antialiased overflow-hidden select-none"
      >
        {children}
      </body>
    </html>
  );
}
