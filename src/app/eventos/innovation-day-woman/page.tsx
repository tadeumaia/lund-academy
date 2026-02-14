import { Suspense, lazy } from 'react'
import { Metadata } from 'next'
import Hero from '@/components/variation-1/hero'
import { Header } from '@/components/Header'
import FacebookPixelWrapper from '@/components/FacebookPixelWrapper'

// Lazy load non-critical components
const CTA = lazy(() => import('@/components/cta'))
const Faqs = lazy(() =>
  import('@/components/Faqs').then(mod => ({ default: mod.Faqs }))
)
const Footer = lazy(() =>
  import('@/components/Footer').then(mod => ({ default: mod.Footer }))
)
const Ingresso = lazy(() => import('@/components/ingresso'))
const Palestrantes = lazy(() => import('@/components/palestrantes'))
const Programacao = lazy(() =>
  import('@/components/programacao').then(mod => ({ default: mod.Programacao }))
)
const Sobre = lazy(() => import('@/components/sobre'))

export const metadata: Metadata = {
  title: 'Lund Innovation Day: Woman',
  description: 'O "Lund Innovation Day: Woman" é um evento inovador que busca transformar a forma como os profissionais abordam a Saúde da Mulher.',
  openGraph: {
    title: 'Lund Innovation Day: Woman',
    description: 'O "Lund Innovation Day: Woman" é um evento inovador que busca transformar a forma como os profissionais abordam a Saúde da Mulher.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lund Innovation Day: Woman',
    description: 'O "Lund Innovation Day: Woman" é um evento inovador que busca transformar a forma como os profissionais abordam a Saúde da Mulher.',
  },
}

export default function Page() {
  const navigation = [
    { name: 'Início', href: '#inicio' },
    { name: 'Palestrantes', href: '#palestrantes' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Programação', href: '#programacao' },
    { name: 'Perguntas', href: '#faq' },
  ]

  return (
    <div className="bg-black">
      <Header
        navigation={navigation}
        ctaButton={{
          text: 'Últimas vagas',
          href: '#ingresso',
          className: 'bg-pink-700 text-white hover:bg-pink-700',
        }}
        backgroundColor="bg-black"
        textColor="text-white"
        mobileMenuBgColor="bg-pink-700"
      />

      {/* Priority content for LCP */}
      <Hero
        title="LUND Innovation Day: Woman"
        titleCta="O EVENTO MAIS ESPERADO DO ANO CHEGOU!"
        description="O setor de saúde e fitness para mulheres está em constante evolução, contudo, muitos Personal Trainers e Profissionais da Saúde ainda não estão plenamente capacitados para aproveitar as oportunidades que surgem nesta área específica."
        bulletPoints={[
          'Interação com os maiores especialistas da área',
          'Médicos, nutricionistas, fisioterapeutas e treinadores',
          'Conhecimentos práticos e resultados comprovados',
          'Certificado digital de conclusão',
        ]}
        ctaButton={{
          text: 'Últimas vagas',
          href: '#ingresso',
        }}
        secondaryButton={{
          text: 'Saiba mais',
          href: '#programacao',
        }}
        videoId="piReT8a9fmI"
        // titleColor="text-pink-600"
        // subtitleColor="text-white"
        // backgroundGradientFrom="from-pink-400"
        // backgroundGradientTo="to-black"
        // ctaColor="bg-pink-600"
      />

      {/* Wrap non-critical content in Suspense boundaries */}
      <Suspense fallback={<div className="h-96 bg-pink-700 animate-pulse" />}>
        <Palestrantes
          backgroundColor="bg-pink-700"
          textColor="text-white"
          subtitleColor="text-white"
        />
      </Suspense>

      <Suspense fallback={<div className="h-48 bg-black animate-pulse" />}>
        <CTA
          title="Não fique de fora."
          subtitle="80% das vagas já foram vendidas."
          textColor="text-white"
          primaryButtonText="Comprar agora"
          primaryButtonHref="https://pay.hotmart.com/W93814884J?off=omq6o0vu&_hi=eyJjaWQiOiIxNzI0NDUzNjQxMzEzMTk2NDY5NTA4MTQwNTg5NjAwIiwiYmlkIjoiMTcyNDQ1MzY0MTMxMzE5NjQ2OTUwODE0MDU4OTYwMCIsInNpZCI6IjYyYzI3YWQ4M2M4MTQ1YWM5NDFmMjY5OTRjZmI3Zjg1In0=.1731507666888"
          bgColor="bg-black"
          primaryButtonColor="bg-pink-600"
          primaryButtonHoverColor="hover:bg-pink-500"
        />
      </Suspense>

      <Suspense fallback={<div className="h-96 bg-black animate-pulse" />}>
        <Sobre />
      </Suspense>

      <Suspense fallback={<div className="h-96 bg-black animate-pulse" />}>
        <Programacao />
      </Suspense>

      <Suspense fallback={<div className="h-96 bg-black animate-pulse" />}>
        <Ingresso />
      </Suspense>

      <Suspense fallback={<div className="h-96 bg-pink-700 animate-pulse" />}>
        <Faqs
          faqs={[
            {
              question: 'Para quem é esse produto?',
              answer:
                'Para profissionais da área da saúde que querem aumentar seu conhecimento técnico e prático sobre exercício no universo feminino, aprendendo com quem está em campo.',
            },
            {
              question: 'Quem serão os Palestrantes?',
              answer:
                'Além do Rafa Lund, teremos grandes nomes do Rio de Janeiro, entre Médicos, Fisioterapeutas e Marketeiros renomados.',
            },
            {
              question: 'Tem Certificado?',
              answer:
                'Quem participar do Evento receberá um certificado digital de conclusão. Alunos podem emitir esse certificado ao final do curso ou entrando em contato com o Autor. Esses certificados podem ser compartilhados em redes sociais como o LinkedIn e inseridos em informações curriculares.',
            },
            {
              question: 'Data e Local do Curso',
              answer:
                'O curso será presencial, realizado no Hotel Windsor Marapendi, na Barra da Tijuca - Rio de Janeiro - RJ. Dia 08/12/2024 das 9 às 18h.',
            },
            {
              question: 'Como faço para comprar?',
              answer: 'Para comprar este curso, clique no botão "Comprar agora".',
            },
          ]}
          backgroundColor="bg-pink-700"
          titleColor="text-white"
          questionColor="text-gray-100"
          answerColor="text-gray-200"
          title="Perguntas Frequentes"
          id="faq"
        />
      </Suspense>

      <Suspense fallback={<div className="h-48 bg-black animate-pulse" />}>
        <Footer />
      </Suspense>

      <FacebookPixelWrapper />
    </div>
  )
}
