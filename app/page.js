import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IntroSection from './components/IntroSection'
import Services from './components/Services'
import About from './components/About'
import OfficeSection from './components/OfficeSection'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import SupportSection from './components/SupportSection'
const page = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <IntroSection />
      <Services />
      <SupportSection/>
      <About />
      <OfficeSection />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  )
}

export default page