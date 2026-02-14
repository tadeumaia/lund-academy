import { UserGroupIcon, UserIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export interface BeneficiosProps {
  title?: string;
  subtitle?: string;
  description?: string;
  beneficiosProfissional?: string[];
  beneficiosAlunas?: string[];
  ctaText?: string;
  ctaLink?: string;
  backgroundColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  descriptionColor?: string;
  cardBgColor?: string;
  cardTitleColor?: string;
  cardItemColor?: string;
  buttonBgColor?: string;
  buttonHoverColor?: string;
}

const defaultBeneficiosProfissional = [
  'Diferenciação no mercado, posicionando-se como referência em treinos para mulheres maduras',
  'Aumento de renda e estabilidade, pela fidelização das alunas e indicação de novas clientes',
  'Autoridade e segurança na prescrição, graças ao método baseado em evidências',
  'Satisfação pessoal ao contribuir verdadeiramente para a saúde e autoestima de um público muitas vezes negligenciado',
]

const defaultBeneficiosAlunas = [
  'Eliminação de dores crônicas com exercícios específicos para suas necessidades',
  'Retomada de atividades que antes causavam desconforto ou insegurança',
  'Desenvolvimento de força funcional que se traduz em melhor qualidade de vida',
  'Aumento da autoestima e confiança com um corpo mais forte e funcional',
  'Prevenção de osteoporose e outras condições comuns nessa faixa etária',
]

export default function Beneficios({
  title = 'Resultados Reais Para Você e Suas Alunas',
  subtitle = 'Transforme Sua Carreira e Suas Alunas',
  description = 'Aumente significativamente sua reputação e faturamento enquanto transforma de verdade a vida das suas alunas com um método testado e aprovado',
  beneficiosProfissional = defaultBeneficiosProfissional,
  beneficiosAlunas = defaultBeneficiosAlunas,
  ctaText = 'Quero Garantir o Método TF3060 Agora',
  ctaLink = '#investimento',
  backgroundColor = 'bg-gallery-950',
  titleColor = 'text-white',
  subtitleColor = 'text-flamingo-400',
  descriptionColor = 'text-gallery-300',
  cardBgColor = 'bg-gallery-900/60',
  cardTitleColor = 'text-white',
  cardItemColor = 'text-gallery-300',
  buttonBgColor = 'bg-flamingo-500',
  buttonHoverColor = 'hover:bg-flamingo-400',
}: BeneficiosProps) {
  return (
    <div id="beneficios" className={`relative ${backgroundColor} py-24 sm:py-32`}>
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-flamingo-950 to-gallery-950 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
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

        <div className="mx-auto mt-16 max-w-7xl gap-8 sm:mt-20 md:flex">
          {/* Card 1 - Benefícios para o Profissional */}
          <div className={`md:w-1/2 p-8 shadow-2xl ${cardBgColor} rounded-3xl ring-1 ring-white/10 backdrop-blur mb-8 md:mb-0`}>
            <div className="flex items-center gap-x-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-flamingo-950/30 ring-1 ring-flamingo-900/50">
                <UserGroupIcon className="h-6 w-6 text-flamingo-400" />
              </div>
              <h3 className={`text-xl font-semibold ${cardTitleColor}`}>
                Para Você, Profissional
              </h3>
            </div>
            <ul className="mt-8 space-y-4">
              {beneficiosProfissional.map((beneficio, index) => (
                <li key={index} className="flex gap-x-3">
                  <div className="mt-1 h-5 w-5 flex-none rounded-full border border-flamingo-500/20 bg-flamingo-950/30 flex items-center justify-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-flamingo-400" />
                  </div>
                  <span className={cardItemColor}>{beneficio}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2 - Benefícios para as Alunas */}
          <div className={`md:w-1/2 p-8 shadow-2xl ${cardBgColor} rounded-3xl ring-1 ring-white/10 backdrop-blur`}>
            <div className="flex items-center gap-x-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-flamingo-950/30 ring-1 ring-flamingo-900/50">
                <UserIcon className="h-6 w-6 text-flamingo-400" />
              </div>
              <h3 className={`text-xl font-semibold ${cardTitleColor}`}>
                Para Suas Alunas
              </h3>
            </div>
            <ul className="mt-8 space-y-4">
              {beneficiosAlunas.map((beneficio, index) => (
                <li key={index} className="flex gap-x-3">
                  <div className="mt-1 h-5 w-5 flex-none rounded-full border border-flamingo-500/20 bg-flamingo-950/30 flex items-center justify-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-flamingo-400" />
                  </div>
                  <span className={cardItemColor}>{beneficio}</span>
                </li>
              ))}
            </ul>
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
