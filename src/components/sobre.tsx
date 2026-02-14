import { Calendar } from "lucide-react";

export default function Example() {
  return (
    <div id="sobre" className="bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
          O evento.
        </h2>
        <p className="mt-8 text-pretty text-lg font-medium text-pink-600 sm:text-xl/8">
          O "Lund Innovation Day: Woman" é um evento inovador que busca
          transformar a forma como os profissionais abordam a Saúde da Mulher.
          <br />
          <br />
          Reconhecendo as especificidades do corpo feminino e os desafios únicos
          enfrentados pelas mulheres em diversas fases da vida, este evento
          surge como uma oportunidade essencial para aqueles que desejam se
          destacar em um mercado cada vez mais exigente e especializado.
          <br />
          <br />
          Ao longo do dia, participantes terão a oportunidade de interagir com os
          maiores especialistas da área, incluindo médicos, nutricionistas,
          fisioterapeutas e treinadores, todos comprometidos em compartilhar
          seus conhecimentos e experiências. Nosso Objetivo: Aprender com quem
          domina a prática e tem resultados comprovados em saúde feminina.
        </p>
        <p className="mt-8 text-pretty text-lg font-medium text-white sm:text-xl/8">
          LOCAL DO EVENTO: <a href="https://g.co/kgs/k1xYwbU" target="_blank" rel="noopener noreferrer" className="text-white hover:text-pink-500 underline">Avenida Lucio Costa, 5400 - Barra da Tijuca, Rio de Janeiro</a>
        </p>
        <div className="mt-8 text-pretty text-lg font-medium text-white sm:text-xl/8 flex items-center justify-center gap-2">
        DATA DO EVENTO:
          <a
            href="data:text/calendar;charset=utf-8,BEGIN:VCALENDAR%0D%0AVERSION:2.0%0D%0ABEGIN:VEVENT%0D%0ADTSTART:20241208T090000%0D%0ADTEND:20241208T180000%0D%0ASUMMARY:Lund Innovation Day: Woman%0D%0ALOCATION:Avenida Lucio Costa, 5400 - Barra da Tijuca, Rio de Janeiro%0D%0ADESCRIPTION:O evento mais esperado do ano para profissionais que trabalham com saúde da mulher.%0D%0AEND:VEVENT%0D%0AEND:VCALENDAR"
            className="text-white hover:text-pink-400 underline"
            download="lund-innovation-day-woman.ics"
          >
            <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            08 de Dezembro de 2024 das 9h às 18h
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}
