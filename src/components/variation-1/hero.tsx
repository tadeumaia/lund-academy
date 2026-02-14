import { StarIcon } from '@heroicons/react/20/solid'
import { YouTubeEmbed } from '@next/third-parties/google'
import { AnimatedTooltip } from './animated-avatar'

const people = [
  {
    id: 1,
    name: 'Antonio Nascimento',
    designation: 'Personal Trainer',
    image: '/images/antonio.png',
  },
  {
    id: 2,
    name: 'Maria Eduarda',
    designation: 'Personal Trainer',
    image: '/images/maria-eduarda.png',
  },
  {
    id: 3,
    name: 'Cristian Massetti',
    designation: 'Personal Trainer',
    image: '/images/cristian.png',
  },
  {
    id: 4,
    name: 'Chris Albuquerque',
    designation: 'Personal Trainer',
    image: '/images/chris.png',
  },
  {
    id: 5,
    name: 'Pedro Costa',
    designation: 'Personal Trainer',
    image: '/images/pedro-costa.png',
  },
  {
    id: 6,
    name: 'Ana Iser',
    designation: 'Personal Trainer',
    image: '/images/ana.png',
  },
]

interface HeroProps {
  title: string
  description: string
  bulletPoints: string[]
  ctaButton: {
    text: string
    href: string
    className?: string
  }
  secondaryButton: {
    text: string
    href: string
    className?: string
  }
  videoId: string
  brandText?: string
  highlightText?: string
  backgroundColor?: string
  textColor?: string
  accentColor?: string
  titleCta?: string
}

export default function Hero({
  titleCta,
  title,
  description,
  ctaButton,
  highlightText = 'Treino Chato e Genérico',
  backgroundColor = 'bg-black',
  textColor = 'text-white',
  accentColor = 'text-flamingo-500',
  videoId,
}: HeroProps) {
  const titleParts = title.split(highlightText)

  return (
    <div className={`${backgroundColor}`}>
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-4 sm:pb-24 lg:flex lg:px-8 lg:pt-16">
        <div className="flex w-full flex-col lg:flex-row">
          <div className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-4">
            {/* Transform Your Game text */}
            <div className="mt-2">
              <span className="inline-flex items-center space-x-2 rounded-full border border-white/20 px-4 py-1 text-sm font-medium uppercase tracking-wider text-white">
                {titleCta}
              </span>
            </div>

            {/* Main heading */}
            <h1 className="mt-6 font-display">
              <span
                className={`block text-4xl font-bold tracking-tight ${textColor} [text-wrap:balance] sm:text-6xl`}
              >
                {titleParts[0]}
                <span className={`${accentColor}`}>{highlightText}</span>
                {titleParts[1]}
              </span>
            </h1>

            {/* Description */}
            <p className={`mt-6 text-lg leading-8 ${textColor}/80`}>
              {description}
            </p>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-col items-center gap-y-4 sm:flex-row sm:gap-x-6">
              <a
                href={ctaButton.href}
                className="group relative w-full overflow-hidden rounded-lg bg-flamingo-500 px-8 py-4 text-center text-base font-semibold text-white shadow-lg transition-all duration-300 hover:bg-flamingo-400 focus:outline-none focus:ring-2 focus:ring-flamingo-400 focus:ring-offset-2 focus:ring-offset-black sm:w-auto sm:py-3.5 sm:text-sm"
              >
                {ctaButton.text}
              </a>

            </div>

            {/* Social proof */}
            <div className="mt-10 flex  gap-2 flex-row">
              <AnimatedTooltip items={people} />
              <div className="ml-3 flex items-center gap-x-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i}>
                    <StarIcon className="h-5 w-5 text-flamingo-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hero video */}
          <div className="mx-auto mt-8 flex max-w-2xl sm:mt-16 lg:ml-10 lg:mr-0 lg:mt-0 lg:pt-16 lg:max-w-none xl:ml-32">
            <div className="w-[calc(100vw-2rem)] mx-auto px-0 sm:px-4 md:px-6 lg:px-0 sm:w-auto max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
              <div className="relative aspect-video w-full sm:w-[38rem] md:w-[40rem] rounded-xl overflow-hidden bg-gray-900 shadow-2xl ring-1 ring-gray-400/10">
                <div className="absolute inset-0 w-full h-full">
                  <YouTubeEmbed
                    videoid={videoId}
                    height={500}
                    params="controls=1&modestbranding=1&showinfo=0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
