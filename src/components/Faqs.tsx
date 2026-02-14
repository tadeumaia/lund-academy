'use client'
import Image from 'next/image'

import { Container } from '@/components/Container'
import backgroundImage from '@/images/background-faqs.jpg'
import { Disclosure } from '@headlessui/react'
import { MinusSmallIcon, PlusSmallIcon } from '@heroicons/react/24/outline'

// Add interface for FAQ item
interface FaqItem {
  question: string
  answer: string
}

// Add interface for component props
interface FaqsProps {
  faqs: FaqItem[]
  backgroundColor?: string
  titleColor?: string
  questionColor?: string
  answerColor?: string
  title?: string
  id?: string
}

export function Faqs({
  faqs,
  backgroundColor = 'bg-flamingo-500',
  titleColor = 'text-gray-900',
  questionColor = 'text-gray-900',
  answerColor = 'text-white',
  title = 'Perguntas Frequentes',
  id = 'perguntas-frequentes'
}: FaqsProps) {
  return (
    <section id={id} className={backgroundColor}>
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-4xl divide-y divide-gray-900/10">
          <h2 className={`text-2xl font-bold leading-10 tracking-tight ${titleColor}`}>
            {title}
          </h2>
          <dl className="mt-10 space-y-6 divide-y divide-gray-900/10">
            {faqs.map((faq) => (
              <Disclosure as="div" key={faq.question} className="pt-6">
                {({ open }) => (
                  <>
                    <dt>
                      <Disclosure.Button className={`flex w-full items-start justify-between text-left ${questionColor}`}>
                        <span className="text-base font-semibold leading-7">{faq.question}</span>
                        <span className="ml-6 flex h-7 items-center">
                          {open ? (
                            <MinusSmallIcon className="h-6 w-6" aria-hidden="true" />
                          ) : (
                            <PlusSmallIcon className="h-6 w-6" aria-hidden="true" />
                          )}
                        </span>
                      </Disclosure.Button>
                    </dt>
                    <Disclosure.Panel as="dd" className="mt-2 pr-12">
                      <p className={`text-base leading-7 ${answerColor}`}>{faq.answer}</p>
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
