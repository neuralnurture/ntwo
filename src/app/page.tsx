import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Products from '@/components/Products'
import NextProduct from '@/components/NextProduct'
import Team from '@/components/Team'
import Services from '@/components/Services'
import Careers from '@/components/Careers'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Products />
      <NextProduct />
      <Team />
      <Services />
      <Careers />
      <Contact />
      <Footer />
    </main>
  )
}
