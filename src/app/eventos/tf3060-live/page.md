import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { LiveSignupForm } from '@/components/live-signup-form'
import { Metadata } from 'next'
import { CalendarDaysIcon } from '@heroicons/react/24/outline'
import FacebookPixelWrapper from '@/components/FacebookPixelWrapper'

const EVENT_DATE = '2025-01-23T21:00:00-03:00' // Brazil timezone
const EVENT_END_DATE = '2025-01-23T22:30:00-03:00' // Assuming 1.5 hours duration

function generateGoogleCalendarLink() {
  const event = {
    text: 'Aula Gratuita e exclusiva: O Segredo do Treino para Mulheres 30-60 Anos',
    details: 'Aula Gratuita e exclusiva sobre o Método TF3060 - Descubra como transformar o treinamento para mulheres maduras e se tornar referência nesse mercado.',
    location: 'Online',
    dates: `${EVENT_DATE}/${EVENT_END_DATE}`,
  }

  const url = new URL('https://www.google.com/calendar/render')
  url.searchParams.set('action', 'TEMPLATE')
  url.searchParams.set('text', event.text)
  url.searchParams.set('details', event.details)
  url.searchParams.set('location', event.location)
  url.searchParams.set('dates', event.dates.replace(/[-:]/g, ''))

  return url.toString()
}

export const metadata: Metadata = {
  title: 'Aula Gratuita e exclusiva: O Segredo do Treino para Mulheres 30-60 Anos | Método TF3060',
  description: 'Descubra como transformar o treinamento para mulheres maduras e se tornar referência nesse mercado. Aula gratuita e exclusiva.',
  openGraph: {
    title: 'Aula Gratuita e exclusiva: O Segredo do Treino para Mulheres 30-60 Anos',
    description: 'Descubra como transformar o treinamento para mulheres maduras e se tornar referência nesse mercado.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Lund Academy',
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
                  Aula ao vivo gratuita e exclusiva
                </span>
              </div>
              <h1 className="mt-10 text-4xl font-bold tracking-tight sm:text-6xl">
                O Segredo do Treino para Mulheres{' '}
                <span className="text-flamingo-500">30-60 Anos</span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-300">
                Descubra como se tornar referência no treinamento especializado para mulheres e transforme a vida das suas alunas.
              </p>
              <div className="mt-8 flex flex-col items-center sm:items-start gap-y-2">
                <div className="flex flex-col gap-y-2">
                  <div className="flex gap-x-6">
                    <div className="w-[104px] rounded-md bg-white/5 p-2 ring-1 ring-white/10">
                      <div className="text-center">
                        <div className="text-2xl font-semibold">23</div>
                        <div className="text-sm text-gray-400">Janeiro</div>
                        <div className="text-sm text-gray-400">2025</div>
                      </div>
                    </div>
                    <div className="w-[104px] rounded-md bg-white/5 p-2 ring-1 ring-white/10">
                      <div className="text-center">
                        <div className="text-2xl font-semibold">21:00</div>
                        <div className="text-sm text-gray-400">Horário de</div>
                        <div className="text-sm text-gray-400">Brasília</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-fulls">
                    <a
                      href={generateGoogleCalendarLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-x-1.5 rounded-md bg-flamingo-500/20 px-2.5 py-1.5 text-sm font-semibold text-flamingo-500 hover:bg-flamingo-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flamingo-400"
                    >
                      <CalendarDaysIcon className="h-4 w-4" />
                      Adicionar ao Calendário
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="mx-auto mt-16 w-full max-w-2xl lg:mt-[5.5rem]">
              <div className="rounded-xl bg-white/5 p-8 ring-1 ring-white/10">
                <h2 className="text-2xl font-bold">Garanta sua vaga gratuita</h2>
                <p className="mt-2 text-gray-300">
                  Preencha seus dados para participar da Aula ao vivo e descobrir em primeira mão o lançamento do Método TF3060.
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
