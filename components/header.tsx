import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div>
              <h1 className="font-bold text-lg leading-none ">MELI 3D</h1>
              <p className="text-xs text-muted-foreground ">SP04 Laboratory</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#sobre" className="text-sm font-medium hover:text-primary transition-colors ">
              Sobre
            </a>
            <a href="#projetos" className="text-sm font-medium hover:text-primary transition-colors ">
              Projetos
            </a>
            <a href="#tecnologia" className="text-sm font-medium hover:text-primary transition-colors ">
              Tecnologia
            </a>
            <a href="#roadmap" className="text-sm font-medium hover:text-primary transition-colors ">
              Roadmap
            </a>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 ">
              Contato
            </Button>
          </nav>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
