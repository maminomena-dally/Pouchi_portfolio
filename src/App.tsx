import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/hero/Hero'
import { Marquee } from '@/components/sections/Marquee'

export function App() {
  return (
    <div className="relative isolate min-h-screen bg-paper">
      <Header />
      <main>
        <Hero />
        <Marquee />
      </main>
    </div>
  )
}
