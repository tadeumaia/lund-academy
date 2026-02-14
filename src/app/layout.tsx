import { Inter, Lexend } from 'next/font/google'
import clsx from 'clsx'
import '@/styles/tailwind.css'
import type { Metadata } from 'next'
import Script from 'next/script'

export const metadata: Metadata = {
  title: {
    template: '%s - Lund Academy',
    default: 'Os melhores cursos de treino | Lund Academy',
  },
  description:
    'A Lund Academy é a melhor plataforma de cursos de treino do Brasil. Com os melhores instrutores e conteúdos, você vai aprender tudo sobre como criar programas de treino personalizados e eficazes.',
}

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const lexend = Lexend({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-lexend',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pt-br"
      className={clsx(
        'h-full scroll-smooth bg-white antialiased',
        inter.variable,
        lexend.variable,
      )}
    >
      <Script defer src="https://cloud.umami.is/script.js" data-website-id="b570d473-11e0-4b08-997f-742098037c51"></Script>
      <body className="flex h-full flex-col">{children}</body>
    </html>
  )
}
