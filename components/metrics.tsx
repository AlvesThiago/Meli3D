import { Card } from "@/components/ui/card"
import { TrendingDown, Clock, DollarSign, Package } from "lucide-react"

export function Metrics() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Resultados Comprovados</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Economia significativa e otimização de processos através da manufatura aditiva
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-3xl font-bold text-primary">90%</span>
            </div>
            <h3 className="font-bold mb-1">Redução de Custos</h3>
            <p className="text-sm text-muted-foreground">Economia em acessórios e peças customizadas</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-foreground/5 to-foreground/[0.02] border-foreground/10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-foreground rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-background" />
              </div>
              <span className="text-3xl font-bold">1.24%</span>
            </div>
            <h3 className="font-bold mb-1">Economia Diária</h3>
            <p className="text-sm text-muted-foreground">Redução na produção através de otimização</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-3xl font-bold text-primary">R$ 1M</span>
            </div>
            <h3 className="font-bold mb-1">Saving Potencial</h3>
            <p className="text-sm text-muted-foreground">Economia estimada no 4º trimestre</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-foreground/5 to-foreground/[0.02] border-foreground/10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-foreground rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-background" />
              </div>
              <span className="text-3xl font-bold">3.5K</span>
            </div>
            <h3 className="font-bold mb-1">Peças Produzidas</h3>
            <p className="text-sm text-muted-foreground">Capas protetoras para Zebra TC22 e TC53</p>
          </Card>
        </div>

        <Card className="p-8 md:p-12 bg-card">
          <h3 className="text-2xl font-bold mb-8 text-center">Impacto por Projeto</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">250</span>
              </div>
              <h4 className="font-bold mb-2">Capas Protetoras POC</h4>
              <p className="text-sm text-muted-foreground">
                Produção de 250 unidades para Zebra TX52x com economia de 90% em custos
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h4 className="font-bold mb-2">Máquinas Personalizadas</h4>
              <p className="text-sm text-muted-foreground">
                Três peças customizadas reduzindo incidentes e manutenção em 1.24%
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">100%</span>
              </div>
              <h4 className="font-bold mb-2">Eliminação de Greves</h4>
              <p className="text-sm text-muted-foreground">
                Produção local eliminou dependência de despachantes aduaneiros
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
