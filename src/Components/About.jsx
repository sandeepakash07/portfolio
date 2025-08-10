import React from 'react'

const About = () => {
  return (
    <section className="h-Screen flex flex-col justify-center items-center gap-10 text-center">
        {/* Title & into */}
        <div className='flex justify-evenly items-center w-full px-4 py-6 text-white bg-black'>
            <h1 className='text-2xl font-semibold'>.../About me...</h1>
            <p className='text-xl font-light '>Hello! I am Sandeep Akash,I'm a <span className='font-medium'>full-stack Developer</span> <br />I have worked <span className='font-medium'>4+ real time projects</span></p>
        </div>
        {/*  */}
    </section>
  )
}

export default About