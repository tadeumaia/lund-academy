import { CpuChipIcon, AdjustmentsHorizontalIcon, ChartBarIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

const features = [
  {
    name: 'Inteligência e Intuição',
    description:
      'Com a precisão de uma Inteligência Artifical, cada treino é adaptado às suas respostas físicas e metas de saúde, assegurando um progresso que é tão pessoal quanto eficaz.',
    icon: CpuChipIcon,
  },
  {
    name: 'Harmonia Tecnológica',
    description:
      'A tecnologia de ponta encontra o equilíbrio perfeito para sua rotina. Nossos algoritmos avançados aprendem com você, adaptando cada sessão para maximizar seu tempo e resultados.',
    icon: AdjustmentsHorizontalIcon,
  },
  {
    name: 'Progresso Pioneiro',
    description:
      'Monitoramento em tempo real e análise de dados levam a ajustes dinâmicos em seu programa, assegurando que cada sessão seja otimizada para sua evolução contínua.',
    icon: ChartBarIcon,
  },
  {
    name: 'Confiança Digital',
    description:
      'Nossa plataforma é o ponto onde a segurança encontra a inovação; uma equipe de elite, armada com ferramentas digitais avançadas, para apoiar seu caminho para uma vida mais plena e ativa.',
    icon: ShieldCheckIcon,
  },
]

export function PrimaryFeatures() {
  return (
    <section id="features" className="bg-gallery-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-black">De viver a gente entende.</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-flamingo-500 sm:text-4xl">
          Alcance a Excelência com a Lund Online
          </p>
          <p className="mt-6 text-lg leading-8 text-black">
          Na intersecção da ciência do exercício e da inovação tecnológica, oferecemos uma experiência de treinamento que redefine o bem-estar.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-black">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-flamingo-600">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-black">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
