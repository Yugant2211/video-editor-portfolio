import { lazy, Suspense } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { VideoModalProvider } from '@/components/video/VideoModal'
import { useSeo } from '@/hooks/useSeo'
import { Hero } from '@/sections/Hero'
import { Showreel } from '@/sections/Showreel'
import { LongForm } from '@/sections/LongForm'
import { ShortForm } from '@/sections/ShortForm'
import { Stats } from '@/sections/Stats'

// Below-the-fold sections load as separate chunks so the first screen stays fast.
const Services = lazy(() => import('@/sections/Services').then((m) => ({ default: m.Services })))
const Workflow = lazy(() => import('@/sections/Workflow').then((m) => ({ default: m.Workflow })))
const About = lazy(() => import('@/sections/About').then((m) => ({ default: m.About })))
const Testimonials = lazy(() => import('@/sections/Testimonials').then((m) => ({ default: m.Testimonials })))
const Creators = lazy(() => import('@/sections/Creators').then((m) => ({ default: m.Creators })))
const Tools = lazy(() => import('@/sections/Tools').then((m) => ({ default: m.Tools })))
const Pricing = lazy(() => import('@/sections/Optional').then((m) => ({ default: m.Pricing })))
const Faq = lazy(() => import('@/sections/Optional').then((m) => ({ default: m.Faq })))
const Contact = lazy(() => import('@/sections/Contact').then((m) => ({ default: m.Contact })))

export default function App() {
  useSeo()
  return (
    <VideoModalProvider>
      <a
        href="#work"
        className="sr-only z-[200] rounded bg-ember px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to work
      </a>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Showreel />
        <LongForm />
        <ShortForm />
        <Suspense fallback={null}>
          <Creators />
          <Services />
          <Tools />
          <Workflow />
          <About />
          <Testimonials />
          <Pricing />
          <Faq />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </VideoModalProvider>
  )
}
