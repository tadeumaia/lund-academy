import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Metadata } from 'next'
import Link from 'next/link'
import { CalendarDaysIcon } from '@heroicons/react/24/outline'
import FacebookPixelWrapper from '@/components/FacebookPixelWrapper'

export const metadata: Metadata = {
  title: 'Inscrição Confirmada | Informações sobre o TreinoAI',
  description: 'Sua inscrição para informações sobre o TreinoAI foi confirmada.',
  robots: 'noindex',
}

export default function SuccessPage() {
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

      <main className="relative isolate min-h-[80vh] flex items-center">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Inscrição Confirmada!
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Parabéns! Você já está inscrito para saber mais informações sobre a Lund Academy.
              Entre agora no nosso grupo do WhatsApp para receber todas as informações.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href="/aula-enaf.pdf"
                download
                className="inline-flex items-center gap-x-2 rounded-md bg-flamingo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-flamingo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flamingo-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                Baixar Material da Aula 1
              </a>
              <a
                href="/enaf-2.pdf"
                download
                className="inline-flex items-center gap-x-2 rounded-md bg-flamingo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-flamingo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flamingo-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                Baixar Material da Aula 2
              </a>
            </div>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="https://chat.whatsapp.com/KsBsl7sbqhSCjoDesOgXIl"
                className="inline-flex items-center gap-x-2 rounded-md bg-[#25D366] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#22BF5B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Entrar no Grupo do WhatsApp
              </a>
              <Link
                href="/"
                className="text-sm font-semibold leading-6 text-white"
              >
                Ver outros cursos <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <FacebookPixelWrapper />
      <Footer />
    </div>
  )
}
