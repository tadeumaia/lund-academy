import Image from 'next/image'
import Link from 'next/link'

interface WhatsappGridProps {
  title?: string
  subtitle?: string
  ctaTitle?: string
  ctaText?: string
  ctaLink?: string
  testimonials?: Array<{
    content?: string
    author?: string
    date?: string
    imageSrc?: string
  }>
  backgroundColor?: string
  titleColor?: string
  accentColor?: string
  subtitleColor?: string
  buttonBgColor?: string
  buttonHoverColor?: string
  testimonialBgColor?: string
  testimonialTextColor?: string
  testimonialAuthorColor?: string
  testimonialDateColor?: string
}

export default function WhatsappGrid({
  title = 'Eu desafio você encontrar outro curso que tenha tantas provas de resultados',
  subtitle,
  ctaTitle = 'Tem alguma dúvida sobre o Método?',
  ctaText = 'Fale com um de nossos especialistas agora mesmo',
  ctaLink = 'https://wa.link/1ca44x',
  testimonials = [],
  backgroundColor = 'bg-black',
  titleColor = 'text-background',
  accentColor = 'text-flamingo-500',
  subtitleColor = 'text-gray-300',
  buttonBgColor = 'bg-green-500',
  buttonHoverColor = 'hover:bg-green-600',
  testimonialBgColor = 'bg-gray-50',
  testimonialTextColor = 'text-gray-800',
  testimonialAuthorColor = 'text-gray-900',
  testimonialDateColor = 'text-gray-500',
}: WhatsappGridProps = {}) {
  // Default images if no testimonials provided
  const defaultImages = [
    '/images/whatsapp/02.jpg',
    '/images/whatsapp/03.jpg',
    '/images/whatsapp/04.jpg',
    '/images/whatsapp/05.jpg',
    '/images/whatsapp/06.jpg',
    '/images/whatsapp/08.jpg',
    '/images/whatsapp/09.jpg',
    '/images/whatsapp/10.jpg',
  ]

  return (
    <div
      id="whatsapp-depoimentos"
      className={`py-20 sm:py-24 ${backgroundColor}`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h2
            className={`text-4xl font-bold md:text-5xl lg:text-6xl ${titleColor} mb-4`}
          >
            {title.includes('provas de resultados') ? (
              <>
                {title.split('provas de resultados')[0]}
                <span className={accentColor}>provas de resultados</span>
                {title.split('provas de resultados')[1]}
              </>
            ) : (
              title
            )}
          </h2>
          {subtitle && (
            <p className={`mt-4 text-lg ${subtitleColor}`}>{subtitle}</p>
          )}
        </div>

        {/* Grid of Messages */}
        <div className="w-full columns-1 gap-6 [column-fill:_balance] md:columns-2 lg:columns-3">
          {/* If testimonials with content are provided, show them */}
          {testimonials.length > 0 && testimonials[0].content
            ? testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`${testimonialBgColor} mb-6 break-inside-avoid overflow-hidden rounded-3xl p-6 shadow-sm`}
                >
                  <p className={`${testimonialTextColor} mb-4`}>
                    {testimonial.content}
                  </p>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className={`font-semibold ${testimonialAuthorColor}`}>
                        {testimonial.author}
                      </p>
                      {testimonial.date && (
                        <p className={`text-xs ${testimonialDateColor}`}>
                          {testimonial.date}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            : /* Otherwise, show the default images */
              defaultImages.map((src, index) => (
                <div
                  key={index}
                  className={`${testimonialBgColor} mb-6 break-inside-avoid overflow-hidden rounded-3xl shadow-sm`}
                >
                  <Image
                    src={src}
                    alt="WhatsApp message showing results"
                    sizes="100vw"
                    width={390}
                    height={600}
                    className="h-auto w-full"
                  />
                </div>
              ))}
        </div>

        {/* CTA Section */}
        {ctaTitle && ctaText && ctaLink && (
          <div className="mt-16 text-center">
            <h3 className="mb-4 text-2xl font-semibold text-white">
              {ctaTitle}
            </h3>
            <Link
              href={ctaLink}
              className={`inline-flex items-center justify-center rounded-full ${buttonBgColor} px-6 py-3 text-base font-semibold text-white shadow-lg transition-colors ${buttonHoverColor}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-2 h-5 w-5"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              {ctaText}
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
