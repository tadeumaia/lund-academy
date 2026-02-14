'use client'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { TestimonialCard } from '@/components/variation-1/testimonial-card'

interface MobileCarouselProps {
  testimonials: Array<{
    name: string
    title: string
    subtitle: string
    description: string
    videoUrl: string
  }>
}

export default function MobileCarousel({ testimonials }: MobileCarouselProps) {
  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {testimonials.map((testimonial) => (
          <CarouselItem key={testimonial.name}>
            <TestimonialCard testimonial={testimonial} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2" />
      <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2" />
    </Carousel>
  )
}
