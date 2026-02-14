import Image from "next/image";
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import rafael from '@/images/rafael.png'

export function About() {
  return (
    <section id="sobre" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#404b52]">Sobre a Lund Academy</h2>
          <div className="flex flex-col md:flex-row items-center space-y-8 md:space-y-0 md:space-x-12">
            <div className="md:w-1/2">
              <Image src={rafael} alt="Rafael Lund" width={500} height={500} className="rounded-full mx-auto shadow-xl" />
            </div>
            <div className="md:w-1/2">
              <h3 className="text-2xl font-semibold mb-4 text-[#404b52]">Rafael Lund - Fundador</h3>
              <p className="text-lg mb-6 text-gray-700">
              Bacharel em Educação Física e Mestre em Ciências do Desporto. Acumula vasta experiência na Preparação Física de atletas de diversas modalidades e ganhou notoriedade como Personal Trainer por atender atrizes de renome, como Deborah Secco, Flávia Alessandra e Juliana Paes.
              Atualmente, atua como CEO do Studio de Treinamento Personalizado Lund Trainers, localizado na Barra da Tijuca, Rio de Janeiro, que atende à alta sociedade e celebridades.
              Criador do Método Lund e do TBE, uma abordagem inovadora que enfatiza a Prática Baseada em Evidência na Prescrição do Treinamento Físico.
              </p>
              <p className="text-lg mb-6 text-gray-700">
                A Lund Academy foi fundada com a missão de tornar a educação de nível profissional acessível a todos. Desde então, ajudamos milhares de indivíduos a alcançar seus objetivos.
              </p>
              <ul className="space-y-2">
                {['Expertise Comprovada', 'Métodos Inovadores', 'Resultados Reais',"Baseado em evidências", 'Suporte Personalizado'].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircleIcon className="w-5 h-5 mr-2 text-[#ea5c2b]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
  );
}
