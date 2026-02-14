'use client'

import { YouTubeEmbed } from '@next/third-parties/google'

interface TestimonialCardProps {
  testimonial: {
    name: string
    title: string
    subtitle: string
    description: string
    videoUrl: string
  }
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-lg">
      <div className="relative aspect-video">
        <YouTubeEmbed videoid={testimonial.videoUrl} params="controls=0" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-flamingo-400">{testimonial.name}</h2>
        <h3 className="font-semibold text-gray-900">{testimonial.title}</h3>
        {testimonial.subtitle && (
          <p className="mt-1 text-sm text-gray-500">{testimonial.subtitle}</p>
        )}
        <p className="mt-4 flex-1 text-sm text-gray-600">
          {testimonial.description}
        </p>
      </div>
    </div>
  )
}
