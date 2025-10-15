import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "Sorter Dematic - BRSP04",
      description:
        "Fabricação de peças customizadas, evitando a greve dos despachantes aduaneiros ocorrida de Dez/2024 a Jun/2025.",
      image: "/yellow-3d-printed-industrial-part.jpg",
      period: "Dez/2024 - Jun/2025",
      impact: "Economia de tempo e custos",
      status: "Concluído",
    },
    {
      title: "Máquinas de Embalagem",
      description:
        "Três peças personalizadas que ajudaram a reduzir incidentes e manutenção, proporcionando uma economia de 1,24% na produção diária.",
      image: "/yellow-3d-printed-machine-part-on-equipment.jpg",
      period: "Jan/2025 - Atual",
      impact: "1.24% economia diária",
      status: "Em produção",
    },
    {
      title: "Capas Protetoras Zebra",
      description:
        "Por meio de uma POC, a produção de 250 capas protetoras para o Zebra TX52x apresentou economia significativa de custos com acessórios em torno de 90%.",
      image: "/protective-case-for-handheld-scanner-device.jpg",
      period: "Out/2024 - Nov/2024",
      impact: "90% redução de custos",
      status: "Concluído",
    },
    {
      title: "Impressão em Massa",
      description:
        "Impressão em massa de aproximadamente 3.500 capas protetoras para as novas Zebra TC22 e TC53. Economia potencial de R$ 1 milhão no 4º trimestre.",
      image: "/mass-production-of-yellow-protective-cases.jpg",
      period: "Q4 2025",
      impact: "R$ 1M economia potencial",
      status: "Planejado",
    },
  ]

  return (
    <section id="projetos" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Projetos em Destaque</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Conheça alguns dos principais projetos desenvolvidos no laboratório MELI 3D
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="aspect-video overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    variant={
                      project.status === "Concluído"
                        ? "default"
                        : project.status === "Em produção"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {project.status}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {project.period}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <TrendingUp className="w-4 h-4" />
                  {project.impact}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
