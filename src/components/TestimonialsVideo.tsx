import Image from 'next/image'

import { Container } from '@/components/Container'
import avatarImage1 from '@/images/avatars/avatar-1.png'
import avatarImage2 from '@/images/avatars/avatar-2.png'
import avatarImage3 from '@/images/avatars/avatar-3.png'
import avatarImage4 from '@/images/avatars/avatar-4.png'
import avatarImage5 from '@/images/avatars/avatar-5.png'

const testimonials = [
  [
    {
      content:
        '“Se estou gostando? Estou adorando!! Acho que o fato de vocês explicarem semanalmente qual o propósito dos treinos daquela semana, faz toda a diferença, gera um comprometimento de nossa parte absurdo, eu pelo menos, nunca tinha tido antes... Estou super consciente da importância de fazer cada treino. Já consigo ver melhoras na minha força e tenho certeza que o resultado que eu quer virá!! Só agradeço pela oportunidade!!! E já aviso que não largo o Lund Online nunca mais...”',
      author: {
        name: 'Letícia',
        role: 'Assinante Lund Online',
        image: avatarImage1,
      },
    },
    {
      content:
        '“Oi Rafa, Boa tarde! Estou amando seus treinos, era o que procurava há anos. Nunca consegui pegar um profissional que combinasse com meu gosto de treino. Pena que estou com restrições por conta da coluna porque adoro tudo isso. Te acompanho há uns 2 anos + ou -, e torcia para que fizesse esse tipo de trabalho. Segunda começo a semana 6, amando o que me aguarda...”',
      author: {
        name: 'Rita de Cássia',
        role: 'Assinante Lund Online',
        image: avatarImage4,
      },
    },
  ],
  [
    {
      content:
        'Vcs são demais.... amanado o programa... cabe no bolso, é quase um personal diariamente no meu lado... os vídeos me ajudam demais... nunca fui tão presente na academia como agora rsrsrs. Peço que nunca parem com este programa... Só preciso agora aprender a me alimentar... tá difícil... mas nutri aki tem me ajudado bastante. Grata Rafa, vc é uma benção.',
      author: {
        name: 'Marcilene',
        role: 'Assinante Lund Online',
        image: avatarImage5,
      },
    },
    {
      content:
        'Rafa, preciso te dizer que seu método é realmente diferenciado. Como estou diferente!!! Minha musculatora está se fortalecendo, sem lesões... Fico muito feliz que você optou por orientar quem não pode estar no seu studio. Eterna gratidão. Minhas dores na lombar, nas costas DESAPARECERAM!',
      author: {
        name: 'Glória',
        role: 'Assinante Lund Online',
        image: avatarImage2,
      },
    },
  ],
  [
    {
      content:
        'Oie!!! Obrigada Rafa" :) Estou mesmo me sentindo mais forte, mesmo com o consaço intrínseco da gravidez. É um divisor de águas pra mim, depois de um prmeiro trimestre completamente limitande, ter disposição e conseguir fazer exercícios de uma maneira estratégica e inteligente. :) Muito obrigada, eu estou muito satisfeita e pretendo continuar até o parto e voltar assim que a médica liberar!',
      author: {
        name: 'Bruna',
        role: 'Assinante Lund Online',
        image: avatarImage3,
      },
    },
  ],
]

function QuoteIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg aria-hidden="true" width={105} height={78} {...props}>
      <path d="M25.086 77.292c-4.821 0-9.115-1.205-12.882-3.616-3.767-2.561-6.78-6.102-9.04-10.622C1.054 58.534 0 53.411 0 47.686c0-5.273.904-10.396 2.712-15.368 1.959-4.972 4.746-9.567 8.362-13.786a59.042 59.042 0 0 1 12.43-11.3C28.325 3.917 33.599 1.507 39.324 0l11.074 13.786c-6.479 2.561-11.677 5.951-15.594 10.17-3.767 4.219-5.65 7.835-5.65 10.848 0 1.356.377 2.863 1.13 4.52.904 1.507 2.637 3.089 5.198 4.746 3.767 2.41 6.328 4.972 7.684 7.684 1.507 2.561 2.26 5.5 2.26 8.814 0 5.123-1.959 9.19-5.876 12.204-3.767 3.013-8.588 4.52-14.464 4.52Zm54.24 0c-4.821 0-9.115-1.205-12.882-3.616-3.767-2.561-6.78-6.102-9.04-10.622-2.11-4.52-3.164-9.643-3.164-15.368 0-5.273.904-10.396 2.712-15.368 1.959-4.972 4.746-9.567 8.362-13.786a59.042 59.042 0 0 1 12.43-11.3C82.565 3.917 87.839 1.507 93.564 0l11.074 13.786c-6.479 2.561-11.677 5.951-15.594 10.17-3.767 4.219-5.65 7.835-5.65 10.848 0 1.356.377 2.863 1.13 4.52.904 1.507 2.637 3.089 5.198 4.746 3.767 2.41 6.328 4.972 7.684 7.684 1.507 2.561 2.26 5.5 2.26 8.814 0 5.123-1.959 9.19-5.876 12.204-3.767 3.013-8.588 4.52-14.464 4.52Z" />
    </svg>
  )
}

export function TestimonialsVideo() {
  return (
    <section
      id="depoimentos"
      aria-label="What our customers are saying"
      className="bg-gallery-50 py-20 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl md:text-center">
          <h2 className="font-display text-3xl tracking-tight text-flamingo-500 sm:text-4xl">
           Vozes Reais, Vitórias Reais
          </h2>
          <p className="mt-4 text-lg tracking-tight text-slate-700">
          Eu duvido você ver essas histórias e não querer a mesma coisa para a sua vida.
          </p>
        </div>
        <ul
          role="list"
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:gap-8 lg:mt-20 lg:max-w-none lg:grid-cols-3"
        >
          {testimonials.map((column, columnIndex) => (
            <li key={columnIndex}>
              <ul role="list" className="flex flex-col gap-y-6 sm:gap-y-8">
                {column.map((testimonial, testimonialIndex) => (
                  <li key={testimonialIndex}>
                    <figure className="relative rounded-2xl bg-white p-6 shadow-xl shadow-slate-900/10">
                      <QuoteIcon className="absolute left-6 top-6 fill-flamingo-100" />
                      <blockquote className="relative">
                        <p className="text-lg tracking-tight text-slate-900">
                          {testimonial.content}
                        </p>
                      </blockquote>
                      <figcaption className="relative mt-6 flex items-center justify-between border-t border-slate-100 pt-6">
                        <div>
                          <div className="font-display text-base text-gallery-900">
                            {testimonial.author.name}
                          </div>
                          <div className="mt-1 text-sm text-flamingo-600">
                            {testimonial.author.role}
                          </div>
                        </div>
                        <div className="overflow-hidden rounded-full bg-slate-50">
                          <Image
                            className="h-14 w-14 object-cover"
                            src={testimonial.author.image}
                            alt=""
                            width={56}
                            height={56}
                          />
                        </div>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
