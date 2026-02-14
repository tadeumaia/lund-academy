import { About } from '@/components/About'
import { Courses } from '@/components/Courses'
import { CoursesCarrousell } from '@/components/CoursesCarrousell'
import { Events } from '@/components/Events'
import { Faqs } from '@/components/Faqs'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Statistics } from '@/components/Statistics'
import { TreinoAIBanner } from '@/components/TreinoAIBanner'
import { Whatsapp } from '@/components/Whatsapp'

export default function Home() {
  const navigation = [
    { name: 'Início', href: '#inicio' },
    { name: 'Cursos', href: '#cursos' },
    { name: 'Eventos', href: '#eventos' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Perguntas Frequentes', href: '#perguntas-frequentes' },
  ]
  const faqs = [
    {
      question: "Quanto tempo tenho acesso aos cursos após a compra?",
      answer: "Você terá acesso vitalício aos cursos após a compra. Isso significa que você pode revisitar o conteúdo sempre que quiser, no seu próprio ritmo."
    },
    {
      question: "Os cursos são adequados para iniciantes?",
      answer: "Sim, nossos cursos são projetados para atender a todos os níveis de experiência. Temos conteúdo específico para iniciantes, bem como material mais avançado para profissionais experientes."
    },
    {
      question: "Existe algum suporte disponível durante o curso?",
      answer: "Absolutamente! Oferecemos suporte através de nossa comunidade online, onde você pode fazer perguntas, interagir com outros alunos e obter orientação dos nossos instrutores."
    },
    {
      question: "Posso acessar os cursos em dispositivos móveis?",
      answer: "Sim, todos os nossos cursos são totalmente responsivos e podem ser acessados em smartphones, tablets e computadores."
    },
    {
      question: "Vocês oferecem certificados de conclusão?",
      answer: "Sim, após concluir um curso, você receberá um certificado digital que pode ser compartilhado em suas redes profissionais."
    }
  ]
  return (
    <div>
      <Header navigation={navigation} backgroundColor="bg-white" />
      <Hero />
      <CoursesCarrousell />
      <Statistics />
      <Whatsapp />
      <Courses />
      <TreinoAIBanner />
      {/* <Events /> */}
      <About />
      <Faqs faqs={faqs} />
      <Footer />
    </div>
  )
}
