'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { submitToActiveCampaign } from '@/app/actions'
import { PhoneInput } from '@/components/ui/phone-input'
import type { Value as PhoneInputValue } from 'react-phone-number-input'

export function LiveSignupForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [phone, setPhone] = useState<PhoneInputValue>()
  const router = useRouter()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setError('')

    if (!phone) {
      setError('Por favor, insira um número de telefone válido')
      setIsSubmitting(false)
      return
    }

    const formData = new FormData(event.currentTarget)
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone,
    }

    try {
      await submitToActiveCampaign(data)
      router.push('/eventos/enaf/sucesso', { scroll: true })
      window.scrollTo(0, 0)
    } catch (error) {
      console.error('Submission Error:', error)
      setError('Ocorreu um erro ao processar sua inscrição. Por favor, tente novamente.')
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
      {error && (
        <div className="rounded-md bg-red-500/10 p-3 text-sm text-red-500">
          {error}
        </div>
      )}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-300">
          Nome completo
        </label>
        <input
          type="text"
          name="name"
          id="name"
          required
          className="mt-2 block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-flamingo-500 sm:text-sm sm:leading-6"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300">
          Email
        </label>
        <input
          type="email"
          name="email"
          id="email"
          required
          className="mt-2 block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-flamingo-500 sm:text-sm sm:leading-6"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-300">
          WhatsApp
        </label>
        <PhoneInput
          value={phone}
          onChange={setPhone}
          defaultCountry="BR"
          id="phone"
          required
          className="text-black"
          // className=""
          // className="mt-2 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-flamingo-500 sm:text-sm sm:leading-6"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 flex w-full justify-center rounded-md bg-flamingo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-flamingo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flamingo-400 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Inscrevendo...' : 'Quero mais novidades da Lund Academy'}
      </button>
    </form>
  )
}
