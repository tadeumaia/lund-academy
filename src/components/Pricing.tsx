'use client'
import { useState } from 'react'
import { RadioGroup } from '@headlessui/react'
import { CheckIcon, InformationCircleIcon } from '@heroicons/react/20/solid'

function SwirlyDoodle(props: React.ComponentPropsWithoutRef<'svg'>) {
    return (
        <svg aria-hidden="true" viewBox="0 0 281 40" preserveAspectRatio="none" {...props}>
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M240.172 22.994c-8.007 1.246-15.477 2.23-31.26 4.114-18.506 2.21-26.323 2.977-34.487 3.386-2.971.149-3.727.324-6.566 1.523-15.124 6.388-43.775 9.404-69.425 7.31-26.207-2.14-50.986-7.103-78-15.624C10.912 20.7.988 16.143.734 14.657c-.066-.381.043-.344 1.324.456 10.423 6.506 49.649 16.322 77.8 19.468 23.708 2.65 38.249 2.95 55.821 1.156 9.407-.962 24.451-3.773 25.101-4.692.074-.104.053-.155-.058-.135-1.062.195-13.863-.271-18.848-.687-16.681-1.389-28.722-4.345-38.142-9.364-15.294-8.15-7.298-19.232 14.802-20.514 16.095-.934 32.793 1.517 47.423 6.96 13.524 5.033 17.942 12.326 11.463 18.922l-.859.874.697-.006c2.681-.026 15.304-1.302 29.208-2.953 25.845-3.07 35.659-4.519 54.027-7.978 9.863-1.858 11.021-2.048 13.055-2.145a61.901 61.901 0 0 0 4.506-.417c1.891-.259 2.151-.267 1.543-.047-.402.145-2.33.913-4.285 1.707-4.635 1.882-5.202 2.07-8.736 2.903-3.414.805-19.773 3.797-26.404 4.829Zm40.321-9.93c.1-.066.231-.085.29-.041.059.043-.024.096-.183.119-.177.024-.219-.007-.107-.079ZM172.299 26.22c9.364-6.058 5.161-12.039-12.304-17.51-11.656-3.653-23.145-5.47-35.243-5.576-22.552-.198-33.577 7.462-21.321 14.814 12.012 7.205 32.994 10.557 61.531 9.831 4.563-.116 5.372-.288 7.337-1.559Z"
            />
        </svg>
    )
}

const frequencies = [
    { value: 'monthly', label: 'Mensal', priceSuffix: '/mês', pricePreffix: '' },
    { value: 'annually', label: 'Semestral', priceSuffix: '', pricePreffix: '6x de' },
]
const tiers = [
    {
        name: 'Básico',
        id: 'tier-basic',
        href: '#',
        price: { monthly: 'R$99', annually: 'R$89' },
        description: 'Fundamentos Fitness com Inteligência e Precisão.',
        features: ['Treino baseado em ciência e tecnologia'],
        mostPopular: false,
    },
    {
        name: 'Lux',
        id: 'tier-lux',
        href: '#',
        price: { monthly: 'R$189', annually: 'R$169' },
        description: 'Conforto e Personalização no seu Treino.',
        features: [
            'Treino baseado em ciência e tecnologia',
            'Acesso a conteúdos exclusivos',
            'Guia Alimentar por nossos nutricionistas',
            '2x correções dos seus exercícios em video por mês',
        ],
        mostPopular: true,
    },
    {
        name: 'Premium',
        id: 'tier-premium',
        href: '#',
        price: { monthly: 'R$289', annually: 'R$259' },
        description: 'Transformação Integral com Acompanhamento de Especialistas',
        features: [
            'Treino baseado em ciência e tecnologia',
            'Acesso a conteúdos exclusivos',
            'Guia Alimentar por nossos nutricionistas',
            '6x correções dos seus exercícios em video por mês',
            'Avaliação Inicial Online',
            'Checkpoints semanais com nossa Equipe',
        ],
        mostPopular: false,
    },
]

function classNames(...classes: any) {
    return classes.filter(Boolean).join(' ')
}

export function Pricing() {
    const [frequency, setFrequency] = useState(frequencies[0])

    return (
        <section id="pricing" className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-flamingo-500">Planos</h2>
                    <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                        <span className="relative whitespace-nowrap">
                            <SwirlyDoodle className="absolute left-0 top-1/2 h-[1em] w-full fill-flamingo-500" />
                            <span className="relative">Investimento</span>
                        </span>{' '}
                        em um Estilo de Vida Superior.
                    </p>
                </div>
                <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600">
                    Escolha o plano que melhor se adequa à sua jornada fitness. Cada opção oferece acesso a treinamentos
                    cientificamente elaborados e personalizados por Inteligência Artificial, garantindo uma experiência
                    exclusiva que se alinha com seus objetivos.
                </p>
                <div className="mt-16 flex justify-center">
                    <RadioGroup
                        defaultValue={frequencies[0]}
                        value={frequency}
                        onChange={setFrequency}
                        className="grid grid-cols-2 gap-x-1 rounded-full p-1 text-center text-xs font-semibold leading-5 ring-1 ring-inset ring-gray-200"
                    >
                        <RadioGroup.Label className="sr-only">Frequência de pagamento</RadioGroup.Label>
                        {frequencies.map((option) => (
                            <RadioGroup.Option
                                key={option.value}
                                value={option}
                                className={({ checked }) =>
                                    classNames(
                                        checked ? 'bg-flamingo-500 text-white' : 'text-gray-500',
                                        'cursor-pointer rounded-full px-2.5 py-1',
                                    )
                                }
                            >
                                <span>{option.label}</span>
                            </RadioGroup.Option>
                        ))}
                    </RadioGroup>
                </div>
                <div className="isolate mx-auto mt-10 grid max-w-md grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {tiers.map((tier) => (
                        <div
                            key={tier.id}
                            className={classNames(
                                tier.mostPopular ? 'ring-2 ring-flamingo-500 bg-flamingo-50' : 'ring-1 ring-gray-200',
                                'rounded-3xl p-8 xl:p-10',
                            )}
                        >
                            <div className="flex items-center justify-between gap-x-4">
                                <h3
                                    id={tier.id}
                                    className={classNames(
                                        tier.mostPopular ? 'text-flamingo-500' : 'text-gray-900',
                                        'text-lg font-semibold leading-8',
                                    )}
                                >
                                    {tier.name}
                                </h3>
                                {tier.mostPopular ? (
                                    <p className="rounded-full bg-flamingo-500/10 px-2.5 py-1 text-xs font-semibold leading-5 text-flamingo-500">
                                        Mais popular
                                    </p>
                                ) : null}
                            </div>
                            <p className="mt-4 text-sm leading-6 text-gray-600">{tier.description}</p>
                            <p className="mt-6 flex items-baseline gap-x-1">
                                {frequency.pricePreffix && (
                                    <span className="text-sm font-semibold leading-6 text-gray-600">
                                        {frequency.pricePreffix}
                                    </span>
                                )}
                                <span className="text-4xl font-bold tracking-tight text-gray-900">
                                    {tier.price[frequency.value as 'monthly' | 'annually']}
                                </span>
                                <span className="text-sm font-semibold leading-6 text-gray-600">
                                    {frequency.priceSuffix}
                                </span>
                            </p>
                            <a
                                href={tier.href}
                                aria-describedby={tier.id}
                                className={classNames(
                                    tier.mostPopular
                                        ? 'bg-flamingo-500 text-white shadow-sm hover:bg-flamingo-400'
                                        : 'text-flamingo-500 ring-1 ring-inset ring-flamingo-200 hover:ring-flamingo-300',
                                    'mt-6 block rounded-md px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600',
                                )}
                            >
                                Eleve Seu Bem-Estar
                            </a>
                            <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600 xl:mt-10">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex gap-x-3">
                                        <CheckIcon className="h-6 w-5 flex-none text-flamingo-500" aria-hidden="true" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
