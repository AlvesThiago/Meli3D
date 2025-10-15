'use client'
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Metrics } from "@/components/metrics"
import { Projects } from "@/components/projects"
import { Technology } from "@/components/technology"
import { Roadmap } from "@/components/roadmap"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Metrics />
        <Projects />
        <Technology />
        <Roadmap />
      </main>
      <Footer />
    </div>
  )
}
