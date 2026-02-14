import Image from 'next/image'
import { Instagram } from 'lucide-react'
import Link from 'next/link'

const people = [
  {
    name: 'Myrian Lund',
    role: 'Planejadora Financeira',
    imageUrl: '/events/lidw/myrian.png',
    bio: 'Palestrante e Professora FGV',
    instagram: 'myrianlund',
  },
  {
    name: 'Ingrid Dias PhD',
    role: 'PhD',
    imageUrl: '/events/lidw/ingrid.png',
    bio: 'Treinamento na Gestação, Pós-parto e Negócios',
    instagram: 'ingridbfdias',
  },
  {
    name: 'Bruna Krawczyk',
    role: 'Fisioterapeuta',
    imageUrl: '/events/lidw/bruna.png',
    bio: 'Fisioterapeuta pélvica | Saúde da Mulher | Educadora Perinatal e Doula | Mestre em Pilates',
    instagram: 'bruna.krawczyk',
  },
  {
    name: 'André Letta',
    role: 'Especialista em Treinamento na Menopausa',
    imageUrl: '/events/lidw/andre.png',
    bio: 'Cuidando da sua saúde, e ajudando você a ter mais desempenho nos esportes e na vida.',
    instagram: 'andreleta10',
  },
  {
    name: 'Maíra Tavares',
    role: 'Educadora Física',
    imageUrl: '/events/lidw/maira.png',
    bio: 'Criadora do Método T.R.I. Resultado de 1 ano em até 3 meses.',
    instagram: 'mairactserodio',
  },
  {
    name: 'Rafael Lund',
    role: 'Bacharel em Educação Física e Mestre em Ciências do Desporto',
    imageUrl: '/events/lidw/rafa.png',
    bio: 'Há 20 anos Transformando a Vida, o Corpo e a Saúde de Mulheres.',
    instagram: 'rafalund',
  },
  {
    name: 'Fabiana Terra',
    role: 'Doutora em Ciências da Reabilitação',
    imageUrl: '/events/lidw/fabiana.png',
    bio: 'Especialista em dor persistente, ajudo fisioterapeutas a aprimorarem seu atendimento clínico',
    instagram: 'fabianaterracunha',
  },
  {
    name: 'Dr. Gabriel Zeitoune',
    role: 'Biomecânica da Corrida',
    imageUrl: '/events/lidw/gabriel.png',
    bio: 'Corra mais FORTE e MAIS RÁPIDO!. Treino de Força Baseado nas FASES da Corrida',
    instagram: 'gabrielgzeitoune',
  },
]

interface PalestrantesProps {
  backgroundColor?: string
  textColor?: string
  subtitleColor?: string
}

export default function Palestrantes({
  backgroundColor = 'bg-black',
  textColor = 'text-gray-900',
  subtitleColor = 'text-gray-600'
}: PalestrantesProps) {
  return (
    <div id="palestrantes" className={`${backgroundColor} py-12 sm:py-16`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl sm:text-center">
          <h2 className={`text-3xl text-balance font-semibold tracking-tight ${textColor} sm:text-4xl`}>
            Nossos incríveis palestrantes.
          </h2>
          <p className={`mt-6 text-lg/8 ${subtitleColor}`}>
            Os maiores especialistas da área, incluindo médicos, nutricionistas, fisioterapeutas e treinadores, todos comprometidos em compartilhar seus conhecimentos e experiências.
          </p>
        </div>
        <ul
          role="list"
          className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-x-6 gap-y-20 sm:grid-cols-2 lg:max-w-4xl lg:gap-x-8 xl:max-w-none"
        >
          {people.map((person) => (
            <li key={person.name} className="flex flex-col gap-6 xl:flex-row">
              <Image
                alt=""
                src={person.imageUrl}
                width={200}
                height={200}
                className="aspect-square rounded-full object-cover shadow-2xl transition-transform duration-300 group-hover:scale-105 bg-white"
              />
              <div className="flex-auto">
                <div className="flex items-center gap-2">
                  <h3 className={`text-lg/8 font-semibold tracking-tight ${textColor}`}>{person.name}</h3>
                  <Link
                    href={`https://instagram.com/${person.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black"
                  >
                    <Instagram size={20} />
                  </Link>
                </div>
                <p className={`text-base/7 ${subtitleColor}`}>{person.role}</p>
                <p className={`mt-6 text-base/7 ${subtitleColor}`}>{person.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
