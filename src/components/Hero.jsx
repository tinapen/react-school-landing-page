import React from 'react'
import Background from '../assets/hero-background.png'

const Hero = () => {
  return (
   <section className="relative h-1/2 md:h-1/3 lg:h-screen bg-fixed" style={{backgroundImage: `url(${Background})`, backgroundSize: 'cover', backgroundPosition: 'center',}}>
    <div className="absolute inset-0 bg-gray-900/70" aria-hidden="true" />
    <div className="relative z-10 pt-52 pb-32 px-4 mx-auto max-w-screen-xl text-center lg:pt-80 lg:pb-12 lg:px-12 sm:h-[50vh] sm:pb-16">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl lg:text-6xl" style={{ textShadow: "2px 2px 6px rgba(0,0,0,0.8)" }}>Welcome to Infotech University</h1>
        <p className="mb-8 text-xl font-lg text-white lg:text-xl sm:px-16 xl:px-48" style={{ textShadow: "2px 2px 6px rgba(0,0,0,0.8)" }}>Shaping Bright Futures</p>
        <div className="flex flex-col mb-8 lg:mb-16 space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
            <a href="#" className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg hover:bg-[#03045E] bg-[#050798] focus:ring-4 focus:ring-blue-300 shadow hover:shadow-xl transition">
                Enroll now
                <svg className="ml-2 mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </a>
        </div>
        
    </div>
</section>
  )
}

export default Hero