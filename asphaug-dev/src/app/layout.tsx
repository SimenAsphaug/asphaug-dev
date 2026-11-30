import './globals.css'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'
import Navbar from './components/Navbar'

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

const description =
  'Simen Asphaug, Senior Cloud Architect. Cloud infrastructure, certifications, projects and writing.'

export const metadata: Metadata = {
  metadataBase: new URL('https://asphaug.dev'),
  title: { default: 'Simen Asphaug', template: '%s | Simen Asphaug' },
  description,
  icons: { icon: '/me.jpg' },
  openGraph: { siteName: 'Simen Asphaug', type: 'website', images: ['/me.jpg'] },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f5f2' },
    { media: '(prefers-color-scheme: dark)', color: '#121516' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${plexSans.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-4 focus:z-10 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="content" className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
          {children}
        </main>
        <footer className="mx-auto mt-24 w-full max-w-6xl px-5 sm:px-8">
          <p className="border-t border-rule py-8 text-sm text-muted">
            &copy; 2025&ndash;{new Date().getFullYear()} Simen Asphaug
          </p>
        </footer>
      </body>
    </html>
  )
}
