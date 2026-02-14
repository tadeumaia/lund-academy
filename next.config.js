/** @type {import('next').NextConfig} */

module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
      },
    ],
  },
  experimental: {
    ppr: true,
  },
  async redirects() {
    return [
      {
        source: '/ml',
        destination: 'https://lp.lundacademy.com.br/ml',
        permanent: true,
      },
      {
        source: '/ebook-agachamento',
        destination: 'https://lp.lundacademy.com.br/ebook-agachamento',
        permanent: true,
      },
      {
        source: '/viverdepersonal',
        destination: 'https://lp.lundacademy.com.br/viverdepersonal',
        permanent: true,
      },
      {
        source: '/ml2024',
        destination: 'https://lp.lundacademy.com.br/ml2024',
        permanent: true,
      },
      {
        source: '/obrigadocursogratuito',
        destination: 'https://lp.lundacademy.com.br/obrigadocursogratuito',
        permanent: true,
      },
      {
        source: '/aula-agachamento',
        destination: 'https://lp.lundacademy.com.br/aula-agachamento',
        permanent: true,
      },
      {
        source: '/treino-evidencias',
        destination: 'https://treinobaseadoemevidencia.com.br/',
        permanent: true,
      },
    ]
  },
}
