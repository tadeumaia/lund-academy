import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import Features from '@/components/variation-1/features'
import Hero from '@/components/variation-1/hero'
import Resultados from '@/components/variation-1/resultados'
import Beneficios from '@/components/variation-1/beneficios'
import Problema from '@/components/variation-1/problema'
import Garantia from '@/components/variation-1/garantia'
import Investimento from '@/components/variation-1/investimento'
import { Metadata } from 'next'
import FacebookPixelWrapper from '@/components/FacebookPixelWrapper'
import WhatsappGrid from '@/components/variation-1/whatsapp-grid'

export const metadata: Metadata = {
  title: 'Método TF3060 | Treinamento Especializado para Mulheres 30-60 Anos',
  description: 'Método baseado em evidências para treinar mulheres de 30 a 60 anos. Elimine dores, torne o exercício prazeroso e fidelize suas clientes com uma abordagem especializada.',
  keywords: 'treinamento feminino, mulheres 30-60 anos, método TF3060, treino especializado, personal trainer, eliminação de dores, exercícios para mulheres maduras',
  openGraph: {
    title: 'Método TF3060 | Treinamento Especializado para Mulheres 30-60 Anos',
    description: 'Método baseado em evidências para treinar mulheres de 30 a 60 anos. Elimine dores, torne o exercício prazeroso e fidelize suas clientes.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Lund Academy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Método TF3060 | Treinamento Especializado para Mulheres',
    description: 'Método baseado em evidências para treinar mulheres de 30 a 60 anos. Elimine dores e fidelize suas clientes.',
    site: '@lundacademy',
    creator: '@lundacademy',
  },
  alternates: {
    canonical: 'https://lundacademy.com.br/cursos/tf3060',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function Page() {
  const navigation = [
    { name: 'Início', href: '#inicio' },
    { name: 'Problema', href: '#problema' },
    { name: 'Método', href: '#metodo' },
    { name: 'Benefícios', href: '#beneficios' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Investimento', href: '#investimento' },
    { name: 'Garantia', href: '#garantia' },
  ]
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,106,40,0.05),transparent_50%)]" />
      </div>
      <div className="relative">
        <Header
          navigation={navigation}
          backgroundColor="bg-black"
          textColor="text-white"
          logoColor="fill-flamingo-500"
          mobileMenuBgColor="bg-black"
          ctaButton={{
            text: 'Quero Aprender Agora',
            href: '#investimento',
            className: "bg-white text-black hover:bg-white/90 transition-colors"
          }}
        />

        <div id="inicio" className="relative">
          <div className="absolute inset-0 bg-black" />
          <Hero
            titleCta="Não de aula sem isso"
            title="Acabe com Treinos Genéricos e Transforme de Vez o Corpo de Mulheres de 30 a 60 Anos"
            highlightText="Transforme de Vez"
            description="Você está cansado de ver alunas desistindo por conta de treinos repetitivos, dores e falta de resultados?"
            bulletPoints={[
              'Diferenciação no mercado como referência em treinos para mulheres maduras',
              'Aumento de renda e estabilidade pela fidelização das alunas',
              'Autoridade e segurança na prescrição com método baseado em evidências',
              'Eliminação de dores crônicas das suas alunas com abordagem segura',
            ]}
            ctaButton={{
              text: 'Quero Aprender o Método TF3060 Agora',
              href: '#investimento',
              className: "group relative isolate rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black shadow-sm transition-all duration-300 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
            }}
            secondaryButton={{
              text: 'Saiba Mais',
              href: '#metodo',
              className: "text-sm font-semibold leading-6 text-white/80 transition-colors hover:text-white"
            }}
            videoId="2hiHgHJUT9g"
            brandText="Método TF3060"
            backgroundColor="bg-black"
            textColor="text-white"
            accentColor="text-flamingo-500"
          />
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-black" />
          <div className="relative">
            <Problema />
            <Features />
            <Beneficios />
            <div id="depoimentos">
              <Resultados />
              <WhatsappGrid />
            </div>
            <Investimento />
            <Garantia />
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-black" />
          <div className="relative">
            <Footer />
          </div>
        </div>
        <FacebookPixelWrapper />
      </div>
    </div>
  )
}
