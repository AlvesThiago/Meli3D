import { Card } from "@/components/ui/card"
import { Building2, Users, Zap, Target } from "lucide-react"

export function About() {
  return (
    <section id="sobre" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Sobre o Laboratório MELI 3D</h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            O MELI 3D é um laboratório de manufatura aditiva de ponta, equipado com tecnologia de impressão 3D
            industrial para desenvolvimento rápido de protótipos e produção de peças customizadas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">Infraestrutura</h3>
            <p className="text-sm text-muted-foreground">
              Laboratório equipado com múltiplas impressoras 3D industriais de última geração
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">Equipe Especializada</h3>
            <p className="text-sm text-muted-foreground">
              Profissionais qualificados em design 3D, engenharia e manufatura aditiva
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">Agilidade</h3>
            <p className="text-sm text-muted-foreground">
              Prototipagem rápida e produção sob demanda com prazos reduzidos
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">Precisão</h3>
            <p className="text-sm text-muted-foreground">
              Alta qualidade e precisão dimensional em todas as peças produzidas
            </p>
          </Card>
        </div>

        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Nossa Missão</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Democratizar o acesso à manufatura aditiva, oferecendo soluções inovadoras e econômicas para
                desenvolvimento de produtos, redução de custos operacionais e otimização de processos industriais.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary-foreground text-xs font-bold">✓</span>
                  </div>
                  <p className="text-sm">Redução de custos com peças customizadas</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary-foreground text-xs font-bold">✓</span>
                  </div>
                  <p className="text-sm">Eliminação de despachantes e processos burocráticos</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary-foreground text-xs font-bold">✓</span>
                  </div>
                  <p className="text-sm">Produção local e sustentável</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden border border-border">
                <img
                  src="/3d-printing-laboratory-with-multiple-printers.jpg"
                  alt="Laboratório MELI 3D"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
