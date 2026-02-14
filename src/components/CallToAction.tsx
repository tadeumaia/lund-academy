export function CallToAction() {
    return (
      <div className="bg-flamingo-500">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ciência.
              <br />
              Em Cada Passo.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white">
             Treinamos nossos alunos de maneira exclusiva porque cada mente, cada
             corpo, cada sonho é único. Tudo baseado em método, ciência e
             conhecimento para mover pessoas.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#pricing"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-black shadow-sm hover:bg-gallery-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Encontre Seu Espaço
              </a>
              <a href="#features" className="text-sm font-semibold leading-6 text-white">
                Saiba mais <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }
