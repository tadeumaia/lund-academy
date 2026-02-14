import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { YouTubeEmbed } from '@next/third-parties/google'
import Link from 'next/link'

// Default testimonials if none are provided
const defaultTestimonials = [
  {
    name: 'JULIANA SOUTO',
    title: 'O melhor investimento que já fez!',
    subtitle: 'Mudou sua vida depois da pandemia',
    description:
      'Mudou sua vida depois da Pandemia. Precisou sair da zona de conforto, quebrar paradigmas e decolou sua vida profissional após fazer o curso.',
    videoUrl: 'Z9vopNUjZIg',
  },
  {
    name: 'Douglas Moura',
    title: 'Não se sentia seguro até fazer o curso.',
    subtitle: 'Agora é personal de alto padrão',
    description:
      'Com os aprendizados do curso, conseguiu se valorizar e começou a ser visto como um dos melhores personais da região em que trabalha.',
    videoUrl: 'npdh8L6LJZk',
  },
  {
    name: 'Ju Vermelho',
    title: 'Trocou clientes que pagavam pouco por clientes que pagavam um valor justo.',
    subtitle: 'Agora atende clientes de alto padrão',
    description:
      'Se transformou em uma nova profissional, ganhou segurança na prescrição e fez uma transição de clientes se tornando uma personal de alto padrão.',
    videoUrl: 'icXjccyRB_E',
  },
  {
    name: 'Wellington Maradona',
    title: 'Ele aumentou a renda sem trabalhar mais!',
    subtitle: 'Agora atende clientes de alto padrão',
    description:
      'Se transformou em uma nova profissional, ganhou segurança na prescrição e fez uma transição de clientes se tornando uma personal de alto padrão.',
    videoUrl: 'LH53BIsYdqg',
  },
]

interface ResultadosProps {
  title?: string;
  subtitle?: string;
  description?: string;
  testimonials?: Array<{
    id?: number;
    name: string;
    role?: string;
    rating?: number;
    content?: string;
    imageSrc?: string;
    title?: string;
    subtitle?: string;
    description?: string;
    videoUrl?: string;
  }>;
  ctaText?: string;
  ctaLink?: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  buttonBgColor?: string;
  buttonHoverColor?: string;
  subtitleColor?: string;
  descriptionColor?: string;
}

export default function Resultados({
  title = "Eu duvido você ver esses resultados e não querer a mesma coisa para a sua vida",
  subtitle,
  description,
  testimonials = defaultTestimonials,
  ctaText = "Garanta Já o Seu Acesso ao Método TF3060",
  ctaLink = "#investimento",
  backgroundColor = "bg-white",
  textColor = "text-gray-900",
  accentColor = "text-flamingo-400",
  buttonBgColor = "bg-flamingo-500",
  buttonHoverColor = "hover:bg-flamingo-400",
  subtitleColor = "text-gray-600",
  descriptionColor = "text-gray-500"
}: ResultadosProps = {}) {
  return (
    <div id="resultados" className={`${backgroundColor} py-20 sm:py-24`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className={`text-balance text-4xl font-semibold tracking-tight ${textColor} sm:text-5xl`}>
            {title.includes("mesma coisa") ? (
              <>
                {title.split("mesma coisa")[0]}
                <span className={accentColor}>
                  mesma coisa
                </span>
                {title.split("mesma coisa")[1]}
              </>
            ) : (
              title
            )}
          </h2>
          {subtitle && (
            <p className={`mt-4 text-lg ${subtitleColor}`}>{subtitle}</p>
          )}
          {description && (
            <p className={`mt-2 text-base ${descriptionColor}`}>{description}</p>
          )}
        </div>

        {/* Single Carousel for all screen sizes */}
        <div className="mt-16">
          <Carousel
            // Embla Carousel options
            opts={{
              align: 'start',
              loop: true,
            }}
            className="relative w-full"
          >
            {/* We use negative left margin & left padding on items to handle spacing */}
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={testimonial.name || index}
                  /*
                    Show 1 item per slide on mobile,
                    2 items per slide on md,
                    3 items per slide on lg
                  */
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <TestimonialCard
                    testimonial={testimonial}
                    accentColor={accentColor}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center rounded-full bg-white p-2 text-black shadow hover:bg-gray-200 focus:bg-gray-200" />
            <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center rounded-full bg-white p-2 text-black shadow hover:bg-gray-200 focus:bg-gray-200" />
          </Carousel>
        </div>
        <div className="mt-16 text-center">
        <Link
          href={ctaLink}
          className={`group relative inline-flex items-center justify-center rounded-full ${buttonBgColor} px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-flamingo-950/50 transition-all duration-300 ${buttonHoverColor} hover:shadow-flamingo-950/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flamingo-500`}
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-flamingo-400/0 via-flamingo-400/10 to-flamingo-400/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {ctaText}
        </Link>
      </div>
      </div>
    </div>
  )
}

// Extracted TestimonialCard component for reuse
function TestimonialCard({
  testimonial,
  accentColor = "text-flamingo-400"
}: {
  testimonial: any;
  accentColor?: string;
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-lg">
      {testimonial.videoUrl ? (
        <div className="relative aspect-video">
          <YouTubeEmbed videoid={testimonial.videoUrl} params="controls=0" />
        </div>
      ) : testimonial.imageSrc ? (
        <div className="relative aspect-video bg-gray-200">
          <img src={testimonial.imageSrc} alt={testimonial.name} className="object-cover w-full h-full" />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        <h2 className={accentColor}>{testimonial.name}</h2>
        <h3 className="font-semibold text-gray-900">{testimonial.title || testimonial.role}</h3>
        {(testimonial.subtitle || testimonial.rating) && (
          <p className="mt-1 text-sm text-gray-500">
            {testimonial.subtitle}
            {testimonial.rating && (
              <span className="flex items-center mt-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </span>
            )}
          </p>
        )}
        <p className="mt-4 flex-1 text-sm text-gray-600">
          {testimonial.description || testimonial.content}
        </p>
      </div>
    </div>
  )
}
