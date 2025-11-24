import Hero from '@/components/sections/home/Hero'
import Features from '@/components/sections/home/Features'
import Faq from '@/components/sections/home/Faq'
import About from '@/components/sections/home/About'
import Contact from '@/components/sections/home/Contact'
import Cta from '@/components/sections/home/Cta'
import Benefits from '@/components/sections/home/Benefits'
import Services from '@/components/sections/home/Services'
import Stats from '@/components/sections/home/Stats'
import Testimonials from '@/components/sections/home/Testimonials'
import Casestudies from '@/components/sections/home/Casestudies'
import Pricing from '@/components/sections/home/Pricing'
import Integrations from '@/components/sections/home/Integrations'
import Process from '@/components/sections/home/Process'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="benefits">
        <Faq />
      </section>
      <section id="services">
        <About />
      </section>
      <section id="stats">
        <Contact />
      </section>
      <section id="testimonials">
        <Cta />
      </section>
      <section id="case-studies">
        <Benefits />
      </section>
      <section id="pricing">
        <Services />
      </section>
      <section id="integrations">
        <Stats />
      </section>
      <section id="process">
        <Testimonials />
      </section>
      <section id="faq">
        <Casestudies />
      </section>
      <section id="about">
        <Pricing />
      </section>
      <section id="contact">
        <Integrations />
      </section>
      <section id="cta">
        <Process />
      </section>
    </>
  )
}