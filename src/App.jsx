import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Menu from './components/Menu.jsx'
import WhyUs from './components/WhyUs.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-body">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
