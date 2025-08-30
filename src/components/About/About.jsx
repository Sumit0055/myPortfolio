import React from 'react'
import ReactTypingEffect from 'react-typing-effect'
import Tilt from 'react-parallax-tilt'
// import profileImg from '../../assets/photo/p1.jpg'
// import profileImg from '../../assets/photo/p2.jpg'
import profileImg from '../../assets/photo/p3.jpg'

const About = () => {
  return (
    <section id='about'
      className='py-4 px-[7vw] md:px[7vw] fontsans mt-16 md:mt-24 lg:mt-32'>
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* left side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'>Hi, I am</h1>
          {/* name */}
          <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight'>Sumit Dutt</h2>
          {/* Skills Heading with Typing effect */}
          <h3 className='text-xl sm:text-2xl md:text-3xl font-semibold text=[#8245ec] leading-tight'>
            <span className='text-white'>I am a <span className='text-[#b00000]'>(M.E.R.N) Full-Stack Developer</span></span>
            {/* <ReactTypingEffect
              text={['Fullstack Developer',
                'coder'
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor)=>(
                <span className='text-[#8245ec]'>{cursor}</span>
              )}
          
          
        >
        </ReactTypingEffect> */}
          </h3>

          {/* About me pagargrap */}
          <p className='text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed'>
            I'm a web developer specializing in both frontend and backend development.
            I build responsive, high-performance websites and web apps using modern technologies.
            also create interactive animation, web experiences using GSAP, Framer Motion to make projects visually engaging and immersive.

          </p>
          {/* Resume Button */}
          <a
  href='https://drive.google.com/file/d/1v_8U3o23mjJuCduiIsPKPWPeZF60SliF/view?usp=drive_link'
  target='_blank'
  className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
  style={{
    background: 'linear-gradient(90deg, #b00000, #b00000)',
    boxShadow: '0 0 2px #b00000, 0 0 2px #b00000, 0 0 40px #b00000',
  }}
>
  Download CV
</a>
        </div>
        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end ">
          <Tilt className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-red-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img src={profileImg} alt="Sumit Dutt" className='w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130, 69, 236,0.5)]' />
          </Tilt>
        </div>
      </div >
    </section >
  )
}

export default About