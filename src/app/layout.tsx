import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Chapter One Cafe - Best Cafe in Magelang | Start Your Story Here',
  description: 'Chapter One Cafe is a highly-rated cafe in Magelang with 4.9 stars from 815+ reviews. Enjoy quality coffee, cozy ambiance, and affordable prices (Rp 25-50K). Opens at 12 PM.',
  keywords: 'cafe in Magelang, coffee shop Magelang, Chapter One Cafe, best cafe Magelang, tempat nongkrong Magelang, cafe enak Magelang',
  authors: [{ name: 'Chapter One Cafe' }],
  openGraph: {
    title: 'Chapter One Cafe - Best Cafe in Magelang',
    description: 'Every great story begins at Chapter One. Visit our cozy cafe in Magelang with 4.9★ rating.',
    type: 'website',
    locale: 'id_ID',
    siteName: 'Chapter One Cafe',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chapter One Cafe - Best Cafe in Magelang',
    description: 'Every great story begins at Chapter One. Visit our cozy cafe in Magelang with 4.9★ rating.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-cafe-cream-50`}>
        {children}
      </body>
    </html>
  )
}
