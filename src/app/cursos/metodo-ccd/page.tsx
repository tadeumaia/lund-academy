import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import Features from '@/components/variation-1/features'
import Hero from '@/components/variation-1/hero'
import Resultados from '@/components/variation-1/resultados'
import Beneficios from '@/components/variation-1/beneficios'
import Problema from '@/components/variation-1/problema'
import Garantia from '@/components/variation-1/garantia'
import Investimento from '@/components/variation-1/investimento'
import { Metadata } from 'next'
import FacebookPixelWrapper from '@/components/FacebookPixelWrapper'
import WhatsappGrid from '@/components/variation-1/whatsapp-grid'
import {
  ExclamationTriangleIcon,
  HandRaisedIcon,
  ClockIcon,
  VideoCameraIcon,
  ChartBarIcon,
  UserGroupIcon,
  CalendarIcon,
  DocumentChartBarIcon,
  ArrowPathIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline'

export const metadata: Metadata = {
  title: 'Método CCD | Treino de Força para Corredores Baseado nas Fases da Corrida',
  description: 'Método científico para prescrever treinos de força para corredores. Reduza lesões, potencialize a performance e diferencie-se no mercado com uma abordagem inovadora baseada na biomecânica da corrida.',
  keywords: 'treino de força para corredores, biomecânica da corrida, método CCD, redução de lesões, performance na corrida, treinador de corrida, treino especializado',
  openGraph: {
    title: 'Método CCD | Treino de Força para Corredores Baseado nas Fases da Corrida',
    description: 'Método científico para prescrever treinos de força para corredores. Reduza lesões e potencialize a performance com uma abordagem inovadora.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Lund Academy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Método CCD | Treino de Força para Corredores',
    description: 'Método científico para prescrever treinos de força para corredores. Reduza lesões e potencialize a performance.',
    site: '@lundacademy',
    creator: '@lundacademy',
  },
  alternates: {
    canonical: 'https://lundacademy.com.br/cursos/metodo-ccd',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function Page() {
  const navigation = [
    { name: 'Início', href: '#inicio' },
    { name: 'Problema', href: '#problema' },
    { name: 'Método', href: '#metodo' },
    { name: 'Benefícios', href: '#beneficios' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Investimento', href: '#investimento' },
    { name: 'Garantia', href: '#garantia' },
  ]

  // Content for Problem Component
  const problemaContent = {
    title: "Não se sinta frustrado",
    subtitle: "O principal dilema dos profissionais que trabalham com corredores",
    description: "Você está cansado de ver seus alunos corredores sofrendo com lesões recorrentes, apesar de todos os seus esforços com treinos de força tradicionais?",
    painPoints: [
      {
        title: "Como reduzir o risco de lesão na corrida do seu aluno sem saber como ele corre?",
        description: "",
        icon: VideoCameraIcon
      },
      {
        title: "Como identificar os efeitos do padrão de contato (calcanhar ou antepé) e adaptar o treino?",
        description: "",
        icon: DocumentChartBarIcon
      },
      {
        title: "Qual o impacto de uma cadência baixa ou alta no risco de lesão do corredor?",
        description: "",
        icon: ChartBarIcon
      },
      {
        title: "Como adaptar o treinamento para cada fase da corrida quando o corpo se comporta de maneiras diferentes?",
        description: "",
        icon: ArrowPathIcon
      },
      {
        title: "Como prescrever treinos de força sem deixar as pernas do corredor pesadas?",
        description: "",
        icon: CalendarIcon
      },
    ],
    ctaText: "Quero Dominar o Método CCD Agora",
    ctaLink: "#investimento"
  };

  // Content for Features Component
  const featuresContent = {
    title: "Método Exclusivo e Comprovado",
    subtitle: "Como Funciona o Método CCD?",
    description: "Desenvolvemos um sistema baseado em evidências para que você possa prescrever treinos de força específicos para cada fase da corrida, garantindo redução de lesões e melhora na performance dos seus alunos.",
    features: [
      {
        name: "Avaliação Biomecânica Simplificada",
        description: "Aprenda a analisar a biomecânica da corrida com apenas uma filmagem de celular. Identifique padrões de movimento, cadência e contato para criar treinos personalizados.",
        icon: VideoCameraIcon
      },
      {
        name: "Treinamento Fase-Específico",
        description: "Domine a prescrição de exercícios específicos para cada fase da corrida: Contato Inicial, Médio Suporte e Propulsão, respeitando as demandas biomecânicas de cada momento.",
        icon: DocumentChartBarIcon
      },
      {
        name: "Periodização Inteligente",
        description: "Implemente um sistema de progressão que respeita o calendário de provas e evita o peso nas pernas antes das competições, mantendo a força e reduzindo o risco de lesões.",
        icon: CalendarIcon
      },
      {
        name: "Diferenciação por Perfil de Corredor",
        description: "Aprenda a adaptar o treinamento conforme o tipo de corredor (calcanhar vs. antepé, cadência alta vs. baixa) para resultados mais eficientes e personalizados.",
        icon: UserGroupIcon
      },
    ],
    ctaText: "Garanta Já o Seu Acesso ao Método CCD",
    ctaLink: "#investimento"
  };

  // Content for Beneficios Component
  const beneficiosContent = {
    title: "Resultados Práticos e Científicos",
    subtitle: "Transforme Sua Carreira e Seus Alunos",
    description: "Destaque-se no mercado enquanto transforma a vida dos seus corredores com resultados mensuráveis baseados em ciência",
    beneficiosProfissional: [
      "Diferenciação no mercado como especialista em biomecânica da corrida",
      "Aumento de renda e estabilidade pela fidelização dos corredores",
      "Autoridade técnica com método baseado em evidências científicas",
      "Capacidade de atender presencialmente e online com as mesmas técnicas",
      "Resultados comprovados e mensuráveis para seus alunos",
    ],
    beneficiosAlunas: [
      "Redução significativa das dores e lesões na corrida",
      "Melhora na economia de corrida e performance em provas",
      "Treinamento personalizado baseado no perfil biomecânico individual",
      "Equilíbrio ideal entre treino de força e corrida sem pernas pesadas",
      "Progressão contínua e segura em distância e velocidade",
    ],
    ctaText: "Quero Me Tornar Especialista em Corredores",
    ctaLink: "#investimento"
  };

  // Content for Resultados Component
  const resultadosContent = {
    title: "Resultados comprovados para profissionais e corredores",
    subtitle: "Veja o impacto do Método CCD na vida dos profissionais e seus alunos",
    description: "Profissionais que implementaram o Método CCD transformaram suas carreiras e os resultados de seus corredores",
    testimonials: [
      {
        id: 1,
        name: "Fernanda Oliveira",
        role: "Personal Trainer",
        rating: 5,
        content: "Antes do método, eu tinha dificuldade em manter corredores como clientes. Agora, tenho uma lista de espera! Meus alunos estão evitando lesões e melhorando seus tempos nas provas. Minha renda aumentou 70% em apenas 3 meses!",
        imageSrc: "/images/testimonials/fernanda.jpg",
      },
      {
        id: 2,
        name: "Carlos Mendes",
        role: "Educador Físico",
        rating: 5,
        content: "Eu sempre tive receio de trabalhar com corredores por não saber adaptar o treino de força. O método me deu confiança e um sistema passo a passo para criar treinos seguros e eficazes. Hoje, 80% da minha clientela é formada por corredores.",
        imageSrc: "/images/testimonials/carlos.jpg",
      },
      {
        id: 3,
        name: "Ana Paula Soares",
        role: "Fisioterapeuta",
        rating: 5,
        content: "Implementei o método no meu studio e os resultados foram impressionantes. Nossos corredores reportam menos dores, melhor performance e estamos recebendo indicações constantes. O investimento se pagou em menos de um mês!",
        imageSrc: "/images/testimonials/ana.jpg",
      },
    ],
    ctaText: "Quero Transformar a Vida dos Meus Corredores",
    ctaLink: "#investimento"
  };

  // Content for WhatsApp Grid
  const whatsappContent = {
    title: "Veja o que nossos alunos dizem sobre o Método CCD",
    subtitle: "Depoimentos reais de profissionais que transformaram sua abordagem de treinamento",
    ctaTitle: "Tem alguma dúvida sobre o Método CCD?",
    ctaText: "Fale com um de nossos especialistas agora mesmo",
    ctaLink: "https://wa.link/1ca44x",
    testimonials: [
      {
        content: "O método CCD mudou completamente minha forma de prescrever treinos para corredores. Agora consigo entender exatamente o que cada atleta precisa baseado na biomecânica individual.",
        author: "Lucas R., Personal Trainer",
        date: "Há 2 semanas",
      },
      {
        content: "Depois que comecei a aplicar o método, as reclamações de 'pernas pesadas' dos meus alunos acabaram. A periodização inteligente fez toda a diferença.",
        author: "Juliana M., Treinadora de Corrida",
        date: "Há 1 mês",
      },
      {
        content: "Trabalho com mais de 15 corredores e o método me permitiu personalizar os treinos para cada um, respeitando suas características biomecânicas. Resultado: zero lesões nos últimos 6 meses!",
        author: "Roberto C., Fisioterapeuta",
        date: "Há 3 meses",
      },
    ]
  };

  // Content for Investimento Component
  const investimentoContent = {
    title: "Investimento",
    subtitle: "Invista em Sua Especialização",
    description: "Transforme-se em referência em treino de força para corredores e destaque-se no mercado",
    features: [
      "Um ano de acesso ao conteúdo do curso",
      "Protocolos de avaliação biomecânica",
      "Planilhas de prescrição fase-específica",
      "Materiais de apoio e referências científicas",
      "Certificado de conclusão",
      "Garantia de 7 dias",
      "Suporte por Grupo de WhatsApp"
    ],
    productName: "Método CCD",
    productDescription: "Domine a prescrição de treinos de força baseados nas fases da corrida e reduza lesões enquanto melhora a performance dos seus corredores.",
    includedTitle: "O que está incluído",
    installmentPrefix: "12x de",
    currency: "R$",
    installmentValue: "51,40",
    fullPrice: "497,00",
    ctaText: "Quero Me Inscrever Agora",
    ctaLink: "https://pay.hotmart.com/C91475145A",
    securityText: "Pagamento 100% seguro via cartão de crédito, boleto ou PIX"
  };

  // Content for Garantia Component
  const garantiaContent = {
    title: "Garantia Incondicional de 7 Dias",
    description: "Se você não ficar satisfeito com o curso por qualquer motivo, basta solicitar o reembolso em até 7 dias após a compra e devolveremos 100% do seu dinheiro. Sem perguntas, sem burocracia.",
    listTitle: "Nossa garantia inclui:",
    garantiaItems: [
      "Reembolso total de 100% do valor",
      "Processo simples e rápido",
      "Sem perguntas ou justificativas",
      "Solicitação em até 7 dias após a compra"
    ],
    ctaText: "Quero Aprender o Método CCD Sem Riscos",
    ctaLink: "#investimento",
    imageSrc: "/images/garantia-selo.png"
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,0.1),transparent_50%)]" />
      </div>
      <div className="relative">
        <Header
          navigation={navigation}
          backgroundColor="bg-[#0f1033]"
          textColor="text-white"
          logoColor="fill-[#4f46e5]"
          mobileMenuBgColor="bg-[#0f1033]"
          ctaButton={{
            text: 'Quero Aprender Agora',
            href: '#investimento',
            className: "bg-[#4f46e5] text-white hover:bg-[#6366f1] transition-colors"
          }}
        />

        <div id="inicio" className="relative">
          <div className="absolute inset-0 bg-[#0f1033]" />
          <Hero
            title="Domine a ciência do treino de força para corredores"
            titleCta="Domine a Biomecânica da Corrida"
            description="Reduza lesões e potencialize a performance dos seus corredores com um método testado cientificamente"
            bulletPoints={[
              'Avalie a biomecânica da corrida com apenas um celular',
              'Prescreva treinos específicos para cada tipo de corredor',
              'Elimine o problema das "pernas pesadas" antes das provas',
              'Diferencie-se no mercado com uma metodologia inovadora',
            ]}
            ctaButton={{
              text: 'Quero Aprender o Método CCD Agora',
              href: '#investimento',
              className: "group relative isolate rounded-full bg-[#4f46e5] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#6366f1] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#101141]"
            }}
            secondaryButton={{
              text: 'Saiba Mais',
              href: '#metodo',
              className: "text-sm font-semibold leading-6 text-white/80 transition-colors hover:text-white"
            }}
            videoId="i6MFFfLhWTw"
            brandText="Método CCD"
            highlightText="do treino de força"
            backgroundColor="bg-[#101141]"
            textColor="text-white"
            accentColor="text-[#6366f1]"
          />
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-[#0f1033]" />
          <div className="relative">
            <Problema
              title={problemaContent.title}
              subtitle={problemaContent.subtitle}
              description={problemaContent.description}
              painPoints={problemaContent.painPoints}
              ctaText={problemaContent.ctaText}
              ctaLink={problemaContent.ctaLink}
              backgroundColor="bg-[#0f1033]"
              titleColor="text-white"
              subtitleColor="text-[#6366f1]"
              descriptionColor="text-[#cbd5e1]"
              itemTitleColor="text-white"
              itemDescriptionColor="text-[#cbd5e1]"
              iconColor="text-[#4f46e5]"
              iconBgColor="bg-[#101141]"
              buttonBgColor="bg-[#4f46e5]"
              buttonHoverColor="hover:bg-[#6366f1]"
            />
            <Features
              title={featuresContent.title}
              subtitle={featuresContent.subtitle}
              description={featuresContent.description}
              features={featuresContent.features}
              ctaText={featuresContent.ctaText}
              ctaLink={featuresContent.ctaLink}
              backgroundColor="bg-[#f8fafc]"
              titleColor="text-[#101141]"
              subtitleColor="text-[#4f46e5]"
              descriptionColor="text-[#475569]"
              featureNameColor="text-[#101141]"
              featureDescriptionColor="text-[#475569]"
              iconColor="text-[#4f46e5]"
              iconBgColor="bg-[#e0e7ff]"
              buttonBgColor="bg-[#4f46e5]"
              buttonHoverColor="hover:bg-[#6366f1]"
            />
            <Beneficios
              title={beneficiosContent.title}
              subtitle={beneficiosContent.subtitle}
              description={beneficiosContent.description}
              beneficiosProfissional={beneficiosContent.beneficiosProfissional}
              beneficiosAlunas={beneficiosContent.beneficiosAlunas}
              ctaText={beneficiosContent.ctaText}
              ctaLink={beneficiosContent.ctaLink}
              backgroundColor="bg-[#101141]"
              titleColor="text-white"
              subtitleColor="text-[#6366f1]"
              descriptionColor="text-[#cbd5e1]"
              cardBgColor="bg-[#0f1033]"
              cardTitleColor="text-white"
              cardItemColor="text-[#cbd5e1]"
              buttonBgColor="bg-[#4f46e5]"
              buttonHoverColor="hover:bg-[#6366f1]"
            />
            <div id="depoimentos">
              <Resultados
                title={resultadosContent.title}
                subtitle={resultadosContent.subtitle}
                description={resultadosContent.description}
                testimonials={resultadosContent.testimonials}
                ctaText={resultadosContent.ctaText}
                ctaLink={resultadosContent.ctaLink}
                backgroundColor="bg-[#f8fafc]"
                textColor="text-[#1e293b]"
                accentColor="text-[#4f46e5]"
                buttonBgColor="bg-[#4f46e5]"
                buttonHoverColor="hover:bg-[#6366f1]"
                subtitleColor="text-[#475569]"
                descriptionColor="text-[#64748b]"
              />
              <WhatsappGrid
                title={whatsappContent.title}
                subtitle={whatsappContent.subtitle}
                ctaTitle={whatsappContent.ctaTitle}
                ctaText={whatsappContent.ctaText}
                ctaLink={whatsappContent.ctaLink}
                testimonials={whatsappContent.testimonials}
                backgroundColor="bg-[#101141]"
                titleColor="text-white"
                accentColor="text-[#6366f1]"
                subtitleColor="text-[#cbd5e1]"
                buttonBgColor="bg-[#4f46e5]"
                buttonHoverColor="hover:bg-[#6366f1]"
                testimonialBgColor="bg-white"
                testimonialTextColor="text-[#1e293b]"
                testimonialAuthorColor="text-[#101141]"
                testimonialDateColor="text-[#64748b]"
              />
            </div>
            <Investimento
              title={investimentoContent.title}
              subtitle={investimentoContent.subtitle}
              description={investimentoContent.description}
              features={investimentoContent.features}
              productName={investimentoContent.productName}
              productDescription={investimentoContent.productDescription}
              includedTitle={investimentoContent.includedTitle}
              installmentPrefix={investimentoContent.installmentPrefix}
              currency={investimentoContent.currency}
              installmentValue={investimentoContent.installmentValue}
              fullPrice={investimentoContent.fullPrice}
              ctaText={investimentoContent.ctaText}
              ctaLink={investimentoContent.ctaLink}
              securityText={investimentoContent.securityText}
            />
            <Garantia
              title={garantiaContent.title}
              description={garantiaContent.description}
              listTitle={garantiaContent.listTitle}
              garantiaItems={garantiaContent.garantiaItems}
              ctaText={garantiaContent.ctaText}
              ctaLink={garantiaContent.ctaLink}
              imageSrc={garantiaContent.imageSrc}
              backgroundColor="bg-[#0f1033]"
              subtitleColor="text-[#6366f1]"
              titleColor="text-white"
              descriptionColor="text-[#cbd5e1]"
              accentColor="text-[#4f46e5]"
              objectionsQuestionColor="text-white"
              objectionsAnswerColor="text-[#cbd5e1]"
              objectionsHoverBgColor="hover:bg-[#101141]/70"
              objectionsHoverTextColor="group-hover:text-[#6366f1]"
              buttonBgColor="bg-[#4f46e5]"
              buttonHoverColor="hover:bg-[#6366f1]"
            />
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-black" />
          <div className="relative">
            <Footer />
          </div>
        </div>
        <FacebookPixelWrapper />
      </div>
    </div>
  )
}
