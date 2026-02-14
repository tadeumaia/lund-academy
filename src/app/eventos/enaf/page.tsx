import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { LiveSignupForm } from '@/components/live-signup-form'
import { Metadata } from 'next'
import FacebookPixelWrapper from '@/components/FacebookPixelWrapper'

export const metadata: Metadata = {
  title: 'Exclusivo para participantes do ENAF: Baixe o material do evento',
  description: 'Baixe o material do evento e continue evoluindo no mercado fitness.',
  openGraph: {
    title: 'Exclusivo para participantes do ENAF: Baixe o material do evento',
    description: 'Baixe o material do evento e continue evoluindo no mercado fitness.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Lund Academy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Exclusivo para participantes do ENAF: Baixe o material do evento',
    description: 'Baixe o material do evento e continue evoluindo no mercado fitness.',
    site: '@lundacademy',
    creator: '@lundacademy',
  },
  alternates: {
    canonical: 'https://lundacademy.com.br/eventos/enaf',
  },
}

export default function LivePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,106,40,0.05),transparent_50%)]" />
      </div>

      <Header
        navigation={[]}
        backgroundColor="bg-black"
        textColor="text-white"
        logoColor="fill-flamingo-500"
        mobileMenuBgColor="bg-black"
      />

      <main>
        {/* Hero Section */}
        <div className="relative isolate overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:pt-4">
              <div className="mt-12 sm:mt-16 lg:mt-8">
                <span className="inline-flex items-center space-x-2 rounded-full bg-flamingo-500/10 px-4 py-1 text-sm font-medium text-flamingo-500 ring-1 ring-inset ring-flamingo-500/20">
                  Exclusivo para participantes do ENAF
                </span>
              </div>
              <h1 className="mt-10 text-4xl font-bold tracking-tight sm:text-6xl">
                Obrigado por participar do ENAF{' '}
                <span className="text-flamingo-500">TREINO FEMININO: Personalização e Resultado </span>
                Você receberá o material do evento em breve!
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-300">
              Fique atento nos próximos lançamentos da Lund Academy!
              </p>
            </div>
            <div className="mx-auto mt-16 w-full max-w-2xl lg:mt-[5.5rem]">
              <div className="rounded-xl bg-white/5 p-8 ring-1 ring-white/10">
                <h2 className="text-2xl font-bold">Garanta seu Acesso Exclusivo</h2>
                <p className="mt-2 text-gray-300">
                Preencha os campos abaixo para receber detalhes sobre a Lund Academy e ficar por dentro de tudo que será apresentado. Dê o próximo passo rumo à evolução do seu negócio!
                </p>
                <LiveSignupForm />
              </div>
            </div>
          </div>
        </div>

        {/* Content Preview Section */}
        {/* <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-flamingo-500">O que você vai descobrir</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Prepare-se para revolucionar seus treinos
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Na live, você vai descobrir os segredos por trás do Método TF3060 e como ele pode transformar sua carreira.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {[
                {
                  title: 'Método Exclusivo',
                  description: 'Conheça a metodologia que está revolucionando o treinamento para mulheres de 30 a 60 anos.',
                },
                {
                  title: 'Cases de Sucesso',
                  description: 'Veja resultados reais de profissionais que já implementaram o método.',
                },
                {
                  title: 'Lançamento Especial',
                  description: 'Seja um dos primeiros a conhecer as condições especiais de lançamento do Método TF3060.',
                },
              ].map((feature) => (
                <div key={feature.title} className="flex flex-col">
                  <dt className="text-base font-semibold leading-7 text-white">
                    {feature.title}
                  </dt>
                  <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-300">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div> */}
      </main>

      <Footer />
      <FacebookPixelWrapper />
    </div>
  )
}
