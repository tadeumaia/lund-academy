import { ExclamationTriangleIcon, ClockIcon, BoltSlashIcon, HandRaisedIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export interface ProblemaProps {
  title?: string;
  subtitle?: string;
  description?: string;
  painPoints?: Array<{
    title: string;
    description: string;
    icon: any;
  }>;
  ctaText?: string;
  ctaLink?: string;
  backgroundColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  descriptionColor?: string;
  itemTitleColor?: string;
  itemDescriptionColor?: string;
  iconColor?: string;
  iconBgColor?: string;
  buttonBgColor?: string;
  buttonHoverColor?: string;
}

const defaultPainPoints = [
  {
    title: 'Desistência',
    description: 'Alta rotatividade de alunas impacta sua renda e reputação profissional.',
    icon: ExclamationTriangleIcon,
  },
  {
    title: 'Treinos Repetitivos',
    description: 'Alunas reclamam da monotonia dos exercícios e falta de progressão clara.',
    icon: ClockIcon,
  },
  {
    title: 'Dores e Lesões',
    description: 'Exercícios inadequados causam desconforto e afastam as alunas do treino.',
    icon: HandRaisedIcon,
  },
  {
    title: 'Falta de Resultados',
    description: 'Ausência de progresso visível gera desmotivação e abandono.',
    icon: BoltSlashIcon,
  },
]

export default function Problema({
  title = 'Não se sinta sozinho',
  subtitle = 'Você está cansado de ver alunas desistindo por conta de treinos repetitivos, dores e falta de resultados?',
  description = 'Muitos profissionais sofrem com a frustração de alunas que abandonam o treino por acharem monótono, sem resultados ou até por se machucarem. Mas existe uma forma de acabar de vez com esse ciclo de desistência.',
  painPoints = defaultPainPoints,
  ctaText = 'Garanta Já o Seu Acesso ao Método TF3060',
  ctaLink = '#investimento',
  backgroundColor = 'bg-transparent',
  titleColor = 'text-flamingo-400',
  subtitleColor = 'text-white',
  descriptionColor = 'text-white/70',
  itemTitleColor = 'text-white',
  itemDescriptionColor = 'text-white/70',
  iconColor = 'text-flamingo-400',
  iconBgColor = 'bg-flamingo-950/30',
  buttonBgColor = 'bg-flamingo-500',
  buttonHoverColor = 'hover:bg-flamingo-400',
}: ProblemaProps) {
  return (
    <div id="problema" className={`relative ${backgroundColor} py-20 sm:py-24`}>
      <div className="absolute inset-0 bg-black" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className={`text-base font-semibold leading-7 ${titleColor}`}>
            {title}
          </h2>
          <p className={`mt-2 text-4xl font-bold tracking-tight ${subtitleColor} sm:text-5xl`}>
            {subtitle}
          </p>
          <p className={`mt-6 text-lg leading-8 ${descriptionColor}`}>
            {description}
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {painPoints.map((point, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-black/50 p-8 transition-all duration-300 hover:bg-black/70 ring-1 ring-white/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-flamingo-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${iconBgColor} ring-1 ring-flamingo-900/50 transition-colors duration-300 group-hover:bg-flamingo-950/50`}>
                    <point.icon className={`h-8 w-8 ${iconColor} transition-transform duration-300 group-hover:scale-110`} aria-hidden="true" />
                  </div>
                  <h3 className={`mt-4 text-lg font-semibold leading-8 ${itemTitleColor} group-hover:text-flamingo-50 transition-colors duration-300`}>
                    {point.title}
                  </h3>
                  <p className={`mt-2 text-base leading-7 ${itemDescriptionColor} group-hover:text-white/80 transition-colors duration-300`}>
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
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

    </div>
  )
}
