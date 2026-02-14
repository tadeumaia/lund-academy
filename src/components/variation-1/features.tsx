import { AcademicCapIcon, ChartBarIcon, HeartIcon, ChatBubbleBottomCenterTextIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export interface FeaturesProps {
  title?: string;
  subtitle?: string;
  description?: string;
  features?: Array<{
    name: string;
    description: string;
    icon: any;
  }>;
  ctaText?: string;
  ctaLink?: string;
  backgroundColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  descriptionColor?: string;
  featureNameColor?: string;
  featureDescriptionColor?: string;
  iconColor?: string;
  iconBgColor?: string;
  buttonBgColor?: string;
  buttonHoverColor?: string;
}

export default function Features({
  title = 'Método Exclusivo e Comprovado',
  subtitle = 'Como Funciona o Método TF3060?',
  description = 'Desenvolvemos um sistema completo e baseado em evidências para que você possa prescrever treinos de força com confiança para mulheres de 30 a 60 anos, garantindo resultados extraordinários e fidelização.',
  features = [
    {
      name: 'Avaliação TF3060',
      description: 'Aprenda a identificar os principais fatores que influenciam o treino de mulheres de 30 a 60 anos: histórico de atividade física, composição corporal, condições de saúde e limitações articulares.',
      icon: AcademicCapIcon,
    },
    {
      name: 'Periodização Adaptativa',
      description: 'Implemente um sistema de progressão que respeita as particularidades femininas, com controle de intensidade, volume e frequência de treino, evitando lesões e garantindo adesão.',
      icon: ChartBarIcon,
    },
    {
      name: 'Exercícios Idade-Específicos',
      description: 'Domine um arsenal de exercícios e suas adaptações, priorizando o fortalecimento do core, consciência corporal e prevenção de dores, comuns em mulheres de meia-idade.',
      icon: HeartIcon,
    },
    {
      name: 'Atendimento Humanizado',
      description: 'Entenda como se comunicar efetivamente com esse público, superando objeções, gerando confiança e transformando suas alunas em fiéis defensoras do seu trabalho.',
      icon: ChatBubbleBottomCenterTextIcon,
    },
  ],
  ctaText = 'Garanta Já o Seu Acesso ao Método TF3060',
  ctaLink = '#investimento',
  backgroundColor = 'bg-white',
  titleColor = 'text-gray-900',
  subtitleColor = 'text-flamingo-500',
  descriptionColor = 'text-gray-600',
  featureNameColor = 'text-gray-900',
  featureDescriptionColor = 'text-gray-600',
  iconColor = 'text-flamingo-500',
  iconBgColor = 'bg-flamingo-50',
  buttonBgColor = 'bg-flamingo-500',
  buttonHoverColor = 'hover:bg-flamingo-400',
}: FeaturesProps) {
  return (
    <div id="metodo" className={`${backgroundColor} px-6 py-24 sm:py-32 lg:px-8`}>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className={`text-base font-semibold leading-7 ${subtitleColor}`}>
          {subtitle}
        </h2>
        <p className={`mt-2 text-3xl font-bold tracking-tight ${titleColor} sm:text-4xl`}>
          {title}
        </p>
        <p className={`mt-6 text-lg leading-8 ${descriptionColor}`}>
          {description}
        </p>
      </div>
      <div className="mx-auto mt-16 max-w-7xl sm:mt-20 lg:px-8">
        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
          {features.map((feature) => (
            <div key={feature.name} className="relative pl-16">
              <dt className={`text-base font-semibold leading-7 ${featureNameColor}`}>
                <div className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg ${iconBgColor}`}>
                  <feature.icon
                    className={`h-6 w-6 ${iconColor}`}
                    aria-hidden="true"
                  />
                </div>
                {feature.name}
              </dt>
              <dd className={`mt-2 text-base leading-7 ${featureDescriptionColor}`}>
                {feature.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-16 text-center">
        <Link
          href={ctaLink}
          className={`group relative inline-flex items-center justify-center rounded-full ${buttonBgColor} px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-flamingo-950/50 transition-all duration-300 ${buttonHoverColor} hover:shadow-flamingo-950/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flamingo-500`}
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-flamingo-400/0 via-flamingo-400/10 to-flamingo-400/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {ctaText}
        </Link>
      </div>
    </div>
  )
}
