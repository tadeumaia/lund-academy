import Link from 'next/link'

export function TreinoAIBanner() {
  return (
    <section className="bg-gradient-to-r from-gray-900 to-gray-800 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Conheça o TreinoAI
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              Nosso parceiro TreinoAI oferece uma plataforma revolucionária para personal trainers e profissionais de educação física.
              Crie treinos personalizados com inteligência artificial, gerencie seus alunos e eleve seu negócio ao próximo nível.
            </p>
            <div className="mt-8">
              <Link
                href="https://www.treinoai.com.br"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center rounded-md bg-flamingo-500 px-5 py-3 text-base font-medium text-white hover:bg-flamingo-600 transition-colors"
              >
                Conhecer o TreinoAI
                <svg
                  className="ml-2 -mr-1 h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </Link>
            </div>
          </div>
          <div className="mt-10 lg:mt-0">
            <div className="bg-gray-700/50 rounded-lg p-8 backdrop-blur">
              <h3 className="text-xl font-semibold text-white mb-4">Por que escolher o TreinoAI?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-flamingo-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Criação de treinos com IA em segundos com você no controle</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-flamingo-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Gestão completa de alunos e treinos</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-flamingo-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Biblioteca com mais de 400 exercícios</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-flamingo-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Acompanhamento de evolução e resultados</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
