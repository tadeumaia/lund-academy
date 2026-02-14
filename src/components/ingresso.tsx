'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Calendar, Users } from 'lucide-react'
import Link from 'next/link'

export default function Ingresso() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      const eventDate = new Date('2024-12-08T06:00:00') // Event start date
      const difference = eventDate.getTime() - now.getTime()

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="ingresso" className="bg-black py-12 px-4 md:py-24">
      <div className="container mx-auto max-w-md">
        <h2 className="text-3xl font-bold text-center text-primary-foreground mb-8">
          Junte-se a nós para uma experiência inesquecível!
        </h2>

        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              Lund Innovation Day II: Woman
            </CardTitle>
            <Badge className="w-fit mx-auto bg-pink-600">Vagas Limitadas</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-4xl font-bold text-center">
              R$ 249 <span className="text-lg font-normal text-muted-foreground">ou até 12x 24,85</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center">
                <Calendar className="mr-2 h-5 w-5 text-primary" />
                <span>08/12/2024 09h às 18h</span>
              </div>
              <div className="flex items-start">
                <MapPin className="mr-2 h-5 w-5 text-primary flex-shrink-0" />
                <span>Barra da Tijuca - RJ - Av. Lucio Costa 5400 (Windsor Marapendi)</span>
              </div>
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <div className="flex items-center justify-center space-x-2 text-sm">
                <Clock className="h-4 w-4" />
                <span>O evento começa em:</span>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-2 text-center">
                <div className="bg-background rounded p-2">
                  <div className="text-2xl font-bold">{timeLeft.days}</div>
                  <div className="text-xs">Dias</div>
                </div>
                <div className="bg-background rounded p-2">
                  <div className="text-2xl font-bold">{timeLeft.hours}</div>
                  <div className="text-xs">Horas</div>
                </div>
                <div className="bg-background rounded p-2">
                  <div className="text-2xl font-bold">{timeLeft.minutes}</div>
                  <div className="text-xs">Minutos</div>
                </div>
                <div className="bg-background rounded p-2">
                  <div className="text-2xl font-bold">{timeLeft.seconds}</div>
                  <div className="text-xs">Segundos</div>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button className="w-full text-lg" size="lg" asChild>
              <Link href="https://pay.hotmart.com/W93814884J?off=omq6o0vu&_hi=eyJjaWQiOiIxNzI0NDUzNjQxMzEzMTk2NDY5NTA4MTQwNTg5NjAwIiwiYmlkIjoiMTcyNDQ1MzY0MTMxMzE5NjQ2OTUwODE0MDU4OTYwMCIsInNpZCI6IjYyYzI3YWQ4M2M4MTQ1YWM5NDFmMjY5OTRjZmI3Zjg1In0=.1731507666888">
                Reserve sua vaga agora
              </Link>
            </Button>
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>Poucos ingressos restantes!</span>
            </div>
          </CardFooter>
        </Card>
      </div>
    </section>
  )
}
