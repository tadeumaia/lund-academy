'use client'

import Link from "next/link"
import Image from 'next/image'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useState } from "react"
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

export function CoursesCarrousell() {
  const [currentCourse, setCurrentCourse] = useState(0)

  const nextCourse = () => {
    setCurrentCourse((prev) => (prev + 1) % courses.length)
  }

  const prevCourse = () => {
    setCurrentCourse((prev) => (prev - 1 + courses.length) % courses.length)
  }

  return (
    <section className="bg-gallery-50 py-12 sm:py-12">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-8 text-center text-[#404b52]">Nossos Cursos em Destaque</h2>
      <div className="relative">
        <div className="overflow-hidden">
          <div className="flex transition-transform duration-300 ease-in-out" style={{ transform: `translateX(-${currentCourse * 100}%)` }}>
            {courses.map((course) => (
              <div key={course.id} className="w-full flex-shrink-0">
                <div className="max-w-2xl mx-auto bg-gray-50 rounded-lg shadow-xl overflow-hidden">
                  <Image src={course.image} alt={course.title} width={600} height={400} className="w-full h-64 object-cover" />
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold mb-3 text-[#404b52]">{course.title}</h3>
                    <p className="text-gray-600 mb-4">{course.description}</p>
                    <Link href={course.link} className="inline-block bg-[#ea5c2b] text-white py-2 px-6 rounded-full hover:bg-[#404b52] transition-colors text-lg font-semibold">
                      Saiba Mais
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button onClick={prevCourse} className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-[#ea5c2b] hover:text-white transition-colors">
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <button onClick={nextCourse} className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-[#ea5c2b] hover:text-white transition-colors">
          <ChevronRightIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  </section>
  )
}
