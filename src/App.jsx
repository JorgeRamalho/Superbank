import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import { Marquee, Stats, Features, Showcase, Security, Testimonials } from './components/Sections.jsx'
import CouponForm from './components/CouponForm.jsx'
import Footer from './components/Footer.jsx'
import { useReveal } from './hooks.js'

export default function App() {
  useReveal()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Features />
        <Showcase />
        <Security />
        <Testimonials />
        <CouponForm />
      </main>
      <Footer />
    </>
  )
}
