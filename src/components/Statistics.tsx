export function Statistics() {
  const stats = [
    { id: 1, name: 'Alunos Impressionados', value: '2.000+' },
    { id: 2, name: 'Horas de Curso', value: '1.000+' },
    { id: 3, name: 'Mensagens na Comunidade', value: '100.000+' },
  ]
  return (
    <section className="bg-[#ea5c2b] py-16 text-white">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold">Nosso Impacto</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <p className="mb-2 text-4xl font-bold md:text-5xl">
                {stat.value}
              </p>
              <p className="text-lg md:text-xl">{stat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
