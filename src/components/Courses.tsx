import Image from "next/image";
import Link from "next/link";
import ml from '@/images/courses/ml.png'
import tbe from '@/images/courses/tbe.png'
import agachamento from '@/images/courses/agachamento.png'
import viverdepersonal from '@/images/courses/vdp.png'

const courses = [
  {
    id: 1,
    title: "Método Lund",
    image: ml,
    description: "Descubra como ser reconhecido, ter cada vez mais clientes e aumentar sua renda como Personal.",
    link: "https://www.lundacademy.com.br/ml"
  },
  {
    id: 2,
    title: "Treino Baseado em Evidências",
    image: tbe,
    description: "Aprenda técnicas de treinamento respaldadas pela ciência para resultados comprovados.",
    link: "/treino-evidencias"
  },
  {
    id: 3,
    title: "Ebook Agachamento",
    image: agachamento,
    description: "Domine a técnica do agachamento com nosso guia completo em formato de ebook.",
    link: "/ebook-agachamento"
  },
  {
    id: 4,
    title: "Curso Viver de Personal",
    image: viverdepersonal,
    description: "Aprenda a construir uma carreira de sucesso como personal trainer.",
    link: "/viver-de-personal"
  },
]
export function Courses() {
  return (
    <section id="cursos" className="py-16 bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-12 text-center text-[#404b52]">Todos os nossos cursos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-gray-50 rounded-lg shadow-xl overflow-hidden transition-transform hover:scale-105">
            <Image src={course.image} alt={course.title} width={600} height={400} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3 text-[#404b52]">{course.title}</h3>
              <p className="text-gray-600 mb-6">{course.description}</p>
              <Link href={course.link} className="inline-block bg-[#ea5c2b] text-white py-2 px-6 rounded-full hover:bg-[#404b52] transition-colors text-lg font-semibold">
                Saiba Mais
              </Link>
            </div>
          </div>
        ))}
      </div>
      {/* <div className="mt-12 text-center">
        <Link href="#contato" className="inline-block bg-[#404b52] text-white py-3 px-8 rounded-full hover:bg-[#ea5c2b] transition-colors text-lg font-semibold">
          Comece Sua Jornada Agora
        </Link>
      </div> */}
    </div>
  </section>
  );
}
