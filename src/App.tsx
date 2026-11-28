import { Header } from '@/components/layout/Header'
import { Experience } from '@/components/sections/experience/Experience'
import { Hero } from '@/components/sections/hero/Hero'
import { Skills } from '@/components/sections/skills/Skills'
import { Education } from '@/components/sections/education/Education'
import { Marquee } from '@/components/sections/Marquee'

export function App() {
  return (
    <div className="relative isolate min-h-screen bg-paper">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Skills />
        <Education />
      </main>
    </div>
  )
}
