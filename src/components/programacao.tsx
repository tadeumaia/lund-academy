import Image from 'next/image'

const talks = [
  {
    speaker: 'Myrian Lund',
    title: 'Finanças para Mulheres',
    description: 'Descubra como mulheres gerenciam o dinheiro de forma diferente dos homens, alcançando, muitas vezes, resultados superiores com menos riscos.',
    imageUrl: '/events/lidw/myrian.png',
    role: 'Planejadora Financeira',
  },
  {
    speaker: 'Ingrid Dias',
    title: 'Treino de Força para Gestantes: Benefícios e Recomendações?',
    description: 'A importância do Treinamento de Força para Saúde Integral da mulher durante e após a Gravidez.',
    imageUrl: '/events/lidw/ingrid.png',
    role: 'PhD',
  },
  {
    speaker: 'Bruna Krawczyk',
    title: 'Importância da Fisioterapia Pélvica para Gestantes e Pós-Parto',
    description: 'Veja a relevância desta especialidade para a saúde das gestantes e mulheres em pós-parto.',
    imageUrl: '/events/lidw/bruna.png',
    role: 'Fisioterapeuta',
  },
  {
    speaker: 'André Letta',
    title: 'Treino de Força na Menopausa: Precisamos ter cuidados especiais?',
    description: 'Quando a mulher começa a ter as mudanças hormonais da menopausa, o treino precisa ser diferente?',
    imageUrl: '/events/lidw/andre.png',
    role: 'Especialista em Treinamento na Menopausa',
  },
  {
    speaker: 'Maíra Tavares',
    title: 'LIPIDEMA: Estratégias de Manejo através do Exercício',
    description: 'Como o treinador pode ajudar na gestão dos sintomas desta condição frequentemente mal compreendida.',
    imageUrl: '/events/lidw/maira.png',
    role: 'Educadora Física',
  },
  {
    speaker: 'Rafael Lund',
    title: 'Mulheres não devem fazer o mesmo treino de homens!',
    description: 'Como o Design de Programa de uma mulher deve ser adaptado para considerar suas particularidades.',
    imageUrl: '/events/lidw/rafa.png',
    role: 'Bacharel em Educação Física e Mestre em Ciências do Desporto',
  },
  {
    speaker: 'Fabiana Terra',
    title: 'Dor Persistente em Mulheres: Prevalência, Áreas Afetadas e Estratégias de Prevenção',
    description: 'Descubra por que certas áreas são mais suscetíveis à dor em mulheres que praticam exercícios e aprenda estratégias eficazes para minimizar o risco.',
    imageUrl: '/events/lidw/fabiana.png',
    role: 'Doutora em Ciências da Reabilitação',
  },
  {
    speaker: 'Dr. Gabriel Zeitoune',
    title: 'Adaptações Neuromusculares da Corrida em mulheres ao longo da vida',
    description: 'Mulheres apresentam risco aumentado de algumas lesões, além de mudanças biomecânicas ao longo das diferentes fases da vida.',
    imageUrl: '/events/lidw/gabriel.png',
    role: 'Biomecânica da Corrida',
  },
]

export function Programacao() {
  return (
    <div id="programacao" className="bg-gradient-to-b from-gray-900 to-gray-950 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl sm:text-center">
          <h2 className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
            Programação.
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Confira nossa programação completa com palestras ministradas pelos maiores especialistas da área.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl space-y-4 lg:max-w-5xl">
          {talks.map((talk) => (
            <div
              key={talk.speaker}
              className="group relative flex flex-col gap-6 rounded-2xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-sm
                         transition-all duration-300 hover:border-gray-700 hover:bg-gray-800/50
                         sm:flex-row sm:items-start"
            >
              <div className="relative flex-shrink-0">
                <Image
                  src={talk.imageUrl}
                  alt={talk.speaker}
                  width={120}
                  height={120}
                  className="aspect-square rounded-full object-cover shadow-2xl transition-transform duration-300 group-hover:scale-105 bg-white"
                />
              </div>

              <div className="flex-1 space-y-3">
                <div>
                  <h3 className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
                    {talk.title}
                  </h3>
                  <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:gap-2">
                    <p className="text-base font-medium text-pink-700">
                      {talk.speaker}
                    </p>
                    <span className="hidden text-gray-600 sm:block">•</span>
                    <p className="text-sm text-gray-400">
                      {talk.role}
                    </p>
                  </div>
                </div>

                <p className="text-base leading-relaxed text-gray-300">
                  {talk.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
