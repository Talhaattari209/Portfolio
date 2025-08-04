import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Muhammad Talha - Software Engineer & AI Developer',
  description: 'Software Engineering student with expertise in AI, computer vision, and fullstack web development. Passionate about creating innovative solutions.',
  keywords: ['Software Engineer', 'AI Developer', 'Computer Vision', 'Fullstack Developer', 'Python', 'TypeScript', 'React', 'Next.js'],
  authors: [{ name: 'Muhammad Talha' }],
  creator: 'Muhammad Talha',
  openGraph: {
    title: 'Muhammad Talha - Software Engineer & AI Developer',
    description: 'Software Engineering student with expertise in AI, computer vision, and fullstack web development.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 