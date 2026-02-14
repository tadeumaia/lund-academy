import { ShieldCheckIcon, CheckCircleIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

const defaultObjections = [
  {
    question: 'Não tenho tempo para estudar um método complexo.',
    answer: 'O Método TF3060 foi criado para ser simples de aplicar, mesmo na rotina atarefada de um profissional de Ed. Física.',
  },
  {
    question: 'Será que esse público (30 a 60 anos) é realmente lucrativo?',
    answer: 'É um público em franco crescimento, com maior poder aquisitivo e que valoriza um método seguro e eficaz.',
  },
  {
    question: 'Tenho medo de não conseguir cumprir o que é prometido.',
    answer: 'Você terá acesso a protocolos e estudos de caso que comprovam a eficácia do método. Além disso, há suporte para suas dúvidas.',
  },
]

interface GarantiaProps {
  title?: string;
  description?: string;
  listTitle?: string;
  garantiaItems?: string[];
  ctaText?: string;
  ctaLink?: string;
  imageSrc?: string;
  objections?: Array<{
    question: string;
    answer: string;
  }>;
  backgroundColor?: string;
  subtitleColor?: string;
  titleColor?: string;
  descriptionColor?: string;
  accentColor?: string;
  objectionsQuestionColor?: string;
  objectionsAnswerColor?: string;
  objectionsHoverBgColor?: string;
  objectionsHoverTextColor?: string;
  buttonBgColor?: string;
  buttonHoverColor?: string;
}

export default function Garantia({
  title = "30 Dias de Garantia Incondicional",
  description = "Se você não estiver completamente satisfeito com o método, devolvemos 100% do seu investimento. Sem perguntas, sem burocracia.",
  listTitle,
  garantiaItems,
  ctaText = "Garanta Já o Seu Acesso ao Método TF3060",
  ctaLink = "#investimento",
  imageSrc,
  objections = defaultObjections,
  backgroundColor = "bg-black",
  subtitleColor = "text-flamingo-400",
  titleColor = "text-white",
  descriptionColor = "text-gallery-300",
  accentColor = "text-flamingo-400",
  objectionsQuestionColor = "text-white",
  objectionsAnswerColor = "text-gallery-300",
  objectionsHoverBgColor = "hover:bg-gallery-900/50",
  objectionsHoverTextColor = "group-hover:text-flamingo-50",
  buttonBgColor = "bg-flamingo-500",
  buttonHoverColor = "hover:bg-flamingo-400"
}: GarantiaProps = {}) {
  return (
    <div id="garantia" className={`${backgroundColor} py-20 sm:py-24`}>
      <div className=" mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center">
            <div className="">
              <div className=" inset-0 rounded-xl bg-flamingo-500/20 blur-xl" />
              <div className=" flex h-20 w-20 items-center justify-center rounded-xl bg-flamingo-950/50 ring-1 ring-flamingo-900/50">
                <ShieldCheckIcon className={`h-12 w-12 ${accentColor}`} />
              </div>
            </div>
          </div>
          <h2 className={`mt-4 text-base font-semibold leading-7 ${subtitleColor}`}>
            Garantia Total de Satisfação
          </h2>
          <p className={`mt-2 text-4xl font-bold tracking-tight ${titleColor} sm:text-5xl`}>
            {title}
          </p>
          <p className={`mt-6 text-lg leading-8 ${descriptionColor}`}>
            {description}
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {objections.map((objection, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl bg-gallery-900/30 p-8 transition-all duration-300 ${objectionsHoverBgColor}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-flamingo-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <h3 className={`text-lg font-semibold leading-8 ${objectionsQuestionColor} ${objectionsHoverTextColor} transition-colors duration-300`}>
                    {objection.question}
                  </h3>
                  <p className={`mt-4 text-base leading-7 ${objectionsAnswerColor} group-hover:text-gallery-200 transition-colors duration-300`}>
                    {objection.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Display garantia items if provided */}
          {listTitle && garantiaItems && garantiaItems.length > 0 && (
            <div className="relative mt-16 overflow-hidden rounded-2xl bg-flamingo-950/20 p-8 ring-1 ring-flamingo-900/50 backdrop-blur-sm lg:p-12">
              <div className="absolute inset-0 bg-gradient-to-br from-flamingo-950/30 to-transparent" />
              <div className="relative">
                <h3 className={`text-2xl font-semibold ${titleColor} text-center mb-8`}>
                  {listTitle}
                </h3>
                <ul className="space-y-4">
                  {garantiaItems.map((item, index) => (
                    <li key={index} className="flex gap-x-3">
                      <CheckCircleIcon className={`h-6 w-6 flex-none ${accentColor}`} aria-hidden="true" />
                      <span className={descriptionColor}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Display guarantee seal if provided */}
          {imageSrc && (
            <div className="flex justify-center mt-8">
              <img src={imageSrc} alt="Selo de garantia" className="h-32 w-auto" />
            </div>
          )}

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
    </div>
  )
}
