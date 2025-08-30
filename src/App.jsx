import React from 'react'
import Navbar from './components/Navbar/Navbar'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Experience from './components/Experience/Experience'
import Work from './components/Work/Work'
import Footer from './components/Footer/Footer'
import Contact from './components/Contact/Contact'
import Education from './components/Education/Education'
import BlurBlob from './BlurBlob'

const App = () => {
  return (
    // bg-[#050414]
    <div className="bg-[#050414] scale-none">
      <BlurBlob position={{ top: "35%", left: "20%" }} size={{ width: "30%", height: "40%" }}></BlurBlob>
      <div className=" relative pt-20">
        <Navbar />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Education />
        <Contact />
        <Footer />



      </div>
    </div>
  )
}

export default App
