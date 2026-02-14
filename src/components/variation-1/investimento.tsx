import { CheckIcon } from '@heroicons/react/20/solid'

export interface InvestimentoProps {
  title?: string;
  subtitle?: string;
  description?: string;
  features?: string[];
  productName?: string;
  productDescription?: string;
  includedTitle?: string;
  installmentPrefix?: string;
  currency?: string;
  installmentValue?: string;
  fullPrice?: string;
  ctaText?: string;
  ctaLink?: string;
  securityText?: string;
}

export default function Investimento({
  title = 'Investimento',
  subtitle = 'Invista em Sua Carreira',
  description = 'Transforme sua carreira e torne-se referência em treinos para mulheres de 30 a 60 anos',
  features = [
    'Um ano de acesso ao conteúdo do curso',
    'Protocolos de avaliação e prescrição',
    'Planilhas e materiais de apoio',
    'Certificado de conclusão',
    'Garantia de 30 dias',
  ],
  productName = 'Método TF3060',
  productDescription = 'Domine a prescrição de treinos de força para mulheres de 30 a 60 anos e destaque-se no mercado.',
  includedTitle = 'O que está incluído',
  installmentPrefix = '12x de',
  currency = 'R$',
  installmentValue = '49,60',
  fullPrice = '497,00',
  ctaText = 'Quero Me Inscrever Agora',
  ctaLink = 'https://pay.hotmart.com/U97455957D',
  securityText = 'Pagamento 100% seguro via cartão de crédito, boleto ou PIX',
}: InvestimentoProps) {
  return (
    <div id="investimento" className="bg-black py-20 sm:py-24">
      <div className=" mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-flamingo-400">
            {title}
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {subtitle}
          </p>
          <p className="mt-6 text-lg leading-8 text-gallery-300">
            {description}
          </p>
        </div>

        <div className=" mx-auto mt-16 max-w-2xl overflow-hidden rounded-3xl bg-gallery-900/30 backdrop-blur-sm sm:mt-20 lg:mx-0 lg:flex lg:max-w-none">
          <div className="absolute inset-0 bg-gradient-to-br from-flamingo-950/10 to-transparent" />
          <div className="p-8 sm:p-10 lg:flex-auto">
            <div className="">
              <h3 className="text-2xl font-bold tracking-tight text-white">
                {productName}
              </h3>
              <p className="mt-6 text-base leading-7 text-gallery-300">
                {productDescription}
              </p>
              <div className="mt-10 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-flamingo-400">
                  {includedTitle}
                </h4>
                <div className="h-px flex-auto bg-gallery-800" />
              </div>
              <ul
                role="list"
                className="mt-8 grid grid-cols-1 gap-4 text-sm leading-6 text-gallery-300 sm:grid-cols-2 sm:gap-6"
              >
                {features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <div className="flex-shrink-0">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-flamingo-950/50 ring-1 ring-flamingo-900/50">
                        <CheckIcon className="h-4 w-4 text-flamingo-400" aria-hidden="true" />
                      </div>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
            <div className=" overflow-hidden rounded-2xl bg-flamingo-950/20 py-10 text-center ring-1 ring-flamingo-900/50 backdrop-blur-sm lg:flex lg:flex-col lg:justify-center lg:py-16">
              <div className=" mx-auto max-w-xs px-8">
                <p className="text-base font-semibold text-gallery-300">{installmentPrefix}</p>
                <div className="mt-6 flex items-baseline justify-center gap-x-2">
                  <span className="text-lg font-semibold text-white">{currency}</span>
                  <span className="text-5xl font-bold tracking-tight text-white">{installmentValue}</span>
                </div>
                <p className="mt-2 text-sm font-semibold leading-6 tracking-wide text-gallery-300">
                  ou {currency} {fullPrice} à vista
                </p>
                <a
                  href={ctaLink}
                  className="mt-10 block w-full rounded-full bg-flamingo-500 px-3 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-flamingo-950/50 transition-all duration-300 hover:bg-flamingo-400 hover:shadow-flamingo-950/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flamingo-500"
                >
                  {ctaText}
                </a>
                <p className="mt-6 text-xs leading-5 text-gallery-400">
                  {securityText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
