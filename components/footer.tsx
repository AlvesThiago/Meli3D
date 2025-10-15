export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">M3D</span>
              </div>
              <div>
                <h3 className="font-bold text-lg leading-none">MELI 3D</h3>
                <p className="text-xs text-background/70">SP04 Laboratory</p>
              </div>
            </div>
            <p className="text-sm text-background/70 leading-relaxed">
              Laboratório de manufatura aditiva de alta precisão
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#sobre" className="text-background/70 hover:text-background transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#projetos" className="text-background/70 hover:text-background transition-colors">
                  Projetos
                </a>
              </li>
              <li>
                <a href="#tecnologia" className="text-background/70 hover:text-background transition-colors">
                  Tecnologia
                </a>
              </li>
              <li>
                <a href="#roadmap" className="text-background/70 hover:text-background transition-colors">
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-background/70">Prototipagem Rápida</li>
              <li className="text-background/70">Produção Customizada</li>
              <li className="text-background/70">Design 3D</li>
              <li className="text-background/70">Consultoria Técnica</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-background/70">SP04 - São Paulo</li>
              <li className="text-background/70">meli3d@empresa.com</li>
              <li className="text-background/70">+55 (11) 9999-9999</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm text-background/70">
          <p>&copy; 2025 MELI 3D Laboratory. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
