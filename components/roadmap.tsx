import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Circle, ArrowRight } from "lucide-react"

export function Roadmap() {
  const roadmapItems = [
    {
      quarter: "Q1 2025",
      title: "Expansão da Capacidade",
      description: "Aquisição de 5 novas impressoras 3D industriais para aumentar a capacidade de produção",
      status: "completed",
    },
    {
      quarter: "Q2 2025",
      title: "Novos Materiais",
      description: "Implementação de materiais técnicos avançados (Nylon, Policarbonato, materiais compostos)",
      status: "in-progress",
    },
    {
      quarter: "Q3 2025",
      title: "Automação de Processos",
      description: "Sistema automatizado de gerenciamento de filas de impressão e controle de qualidade",
      status: "planned",
    },
    {
      quarter: "Q4 2025",
      title: "Produção em Massa",
      description: "Início da produção em larga escala de 3.500 capas protetoras Zebra TC22/TC53",
      status: "planned",
    },
    {
      quarter: "Q1 2026",
      title: "Certificações",
      description: "Obtenção de certificações ISO 9001 para processos de manufatura aditiva",
      status: "planned",
    },
    {
      quarter: "Q2 2026",
      title: "Expansão de Serviços",
      description: "Oferta de serviços de design 3D e consultoria para outros departamentos",
      status: "planned",
    },
  ]

  return (
    <section id="roadmap" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Próximos Passos</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Nosso roadmap de evolução e expansão do laboratório MELI 3D
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {roadmapItems.map((item, index) => (
              <Card
                key={index}
                className={`p-6 ${item.status === "completed" ? "bg-primary/5 border-primary/20" : item.status === "in-progress" ? "bg-card border-primary/40 shadow-lg" : "bg-card"}`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {item.status === "completed" ? (
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    ) : item.status === "in-progress" ? (
                      <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                      </div>
                    ) : (
                      <Circle className="w-6 h-6 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-mono font-medium text-primary">{item.quarter}</span>
                      {item.status === "in-progress" && (
                        <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-medium">
                          Em andamento
                        </span>
                      )}
                      {item.status === "completed" && (
                        <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-medium">
                          Concluído
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="mt-12 p-8 md:p-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Quer saber mais sobre nossos projetos?</h3>
              <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
                Entre em contato com nossa equipe para discutir como o MELI 3D pode ajudar no desenvolvimento de
                soluções customizadas para seu departamento.
              </p>
              <Button size="lg" variant="secondary" className="group">
                Fale conosco
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
