import React from 'react'

const About = () => {
  return (
   <section className="bg-white lg:h-[90vh] py-10">
    <h3 className="mb-8 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-4xl lg:text-5xl text-center">About Us</h3>
    <div className="gap-16 items-center pt-12 pb-16 px-4 mx-auto max-w-screen-xl lg:grid lg:grid-cols-2 lg:pt-16 lg:pb-20 lg:px-6">
        <div className="font-light text-gray-700 sm:text-lg">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900">Shaping students for brighter future</h2>
            <p className="mb-4 text-2xl">Infotech University is a modern institution dedicated to empowering students with cutting-edge knowledge in technology, innovation, and leadership.</p>
            <p className="text-2xl">Our mission is to shape bright futures by providing world-className education, hands-on training, and a supportive learning environment. At Infotech University, we believe in nurturing talent, fostering creativity, and preparing graduates to thrive in a fast-changing digital world.</p>
        </div>
        <div className="grid  mt-6">
            <img className="w-full h-96 object-cover rounded-xl shadow-lg" src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/content/office-long-2.png" alt="office content 1"/>
        </div>
    </div>
</section>
  )
}

export default About