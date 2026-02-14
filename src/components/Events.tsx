import Image from "next/image";
import Link from "next/link";

const courses = [
  {
    id: 1,
    title: "Lund Innovation Day: Mulher",
    image: "/events/lidw.png",
    description: "O setor de saúde e fitness para mulheres está em constante evolução, contudo, muitos Personal Trainers e Profissionais da Saúde ainda não estão plenamente capacitados para aproveitar as oportunidades que surgem nesta área específica.",
    link: "/eventos/innovation-day-woman"
  },
]
export function Events() {
  return (
    <section id="eventos" className="py-16 bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-12 text-center text-[#404b52]">Eventos Lund Academy</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-gray-50 rounded-lg shadow-xl overflow-hidden transition-transform hover:scale-105">
            <Image src={course.image} alt={course.title} width={600} height={400} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3 text-[#404b52]">{course.title}</h3>
              <p className="text-gray-600 mb-6">{course.description}</p>
              <Link href={course.link} className="inline-block bg-[#ea5c2b] text-white py-2 px-6 rounded-full hover:bg-[#404b52] transition-colors text-lg font-semibold">
                Inscreva-se
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
  );
}
