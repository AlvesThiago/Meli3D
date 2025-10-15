import { Card } from "@/components/ui/card"
import { Layers, Gauge, Thermometer, Boxes } from "lucide-react"

export function Technology() {
  return (
    <section id="tecnologia" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Tecnologia e Capacidades</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Equipamentos de ponta e processos otimizados para máxima qualidade
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Layers className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Tecnologia FDM/FFF</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Impressão por deposição de material fundido com alta precisão e resistência mecânica
                </p>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Resolução de camada: 0.1mm - 0.4mm</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Volume de impressão: até 300x300x400mm</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Múltiplas impressoras operando simultaneamente</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Boxes className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Materiais Disponíveis</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Ampla variedade de filamentos para diferentes aplicações
                </p>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>PLA, PETG, ABS para uso geral</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>TPU flexível para peças com elasticidade</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Nylon e materiais técnicos para alta resistência</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Gauge className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Controle de Qualidade</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Processos rigorosos para garantir precisão dimensional
                </p>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Inspeção visual e dimensional de todas as peças</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Testes de encaixe e funcionalidade</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Documentação completa de cada lote produzido</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Thermometer className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Ambiente Controlado</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Condições ideais para impressão de alta qualidade
                </p>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Temperatura e umidade controladas</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Monitoramento 24/7 das impressões</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span>Sistema de filtragem de ar para ambiente limpo</span>
              </li>
            </ul>
          </Card>
        </div>

        <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Capacidade de Produção</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Com múltiplas impressoras operando simultaneamente, o laboratório MELI 3D tem capacidade para produzir
              milhares de peças por mês, mantendo alta qualidade e prazos reduzidos.
            </p>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-primary mb-1">15+</div>
                <div className="text-sm text-muted-foreground">Impressoras Ativas</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">24/7</div>
                <div className="text-sm text-muted-foreground">Operação Contínua</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">5K+</div>
                <div className="text-sm text-muted-foreground">Peças/Mês</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
