import React from 'react';
import author from '../assets/author.jpg';

const About = () => {
  const frontendSkills = ['HTML', 'CSS', 'JavaScript', 'React', 'TailwindCSS', 'Next.js', 'Shadcn/UI'];
  const backendSkills = ['Node.js', 'Express', 'MongoDB', 'MySQL'];
  const toolsSkills = ['Git', 'GitHub', 'Postman', 'VS Code'];
  const otherSkills = ['Firebase', 'Cloudinary', 'Heroku', 'Netlify', 'Vercel'];

  const skillSections = [
    { title: "Front-End", skills: frontendSkills },
    { title: "Back-End", skills: backendSkills },
    { title: "Tool-Kit Skills", skills: toolsSkills },
    { title: "Other Skills", skills: otherSkills }
  ];

  return (
    <section className="min-h-screen flex flex-col justify-evenly items-center gap-10 text-center bg-black">
      {/* Title & Intro */}
      <div className='flex flex-col items-center gap-4 text-white px-4 py-6'>
        <h1 className='text-2xl font-semibold'>.../About me...</h1>
        <p className='text-xl font-light'>
          Hello! I am <span className='font-medium'>Sandeep Akash</span>, I'm a <span className='font-medium'>Full-Stack Developer</span>
          <br />I have worked on <span className='font-medium'>4+ real-time projects</span>.
        </p>
      </div>

      {/* Main Layout */}
      <div className='flex flex-col lg:flex-row justify-center items-center gap-10 w-full h-full px-4'>
        {/* Left Skills */}
        <div className="flex flex-col gap-6 w-full lg:w-1/3 z-10">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-900/30 via-transparent to-blue-900/30 blur-2xl animate-pulse"></div>
          {skillSections.slice(0, 2).map((section, idx) => (
            <SkillCard key={idx} section={section} />
          ))}
        </div>

        {/* Center Profile */}
        <div className='flex flex-col justify-center items-center text-white'>
          <img
            src={author}
            alt="author"
            className='h-[300px] w-[300px] object-cover object-center rounded-full grayscale border-4 border-purple-600 shadow-lg shadow-purple-500/30'
          />
        </div>

        {/* Right Skills */}
        <div className="flex flex-col gap-6 w-full lg:w-1/3 z-10">
          {skillSections.slice(2).map((section, idx) => (
            <SkillCard key={idx} section={section} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Reusable skill card component
const SkillCard = ({ section }) => (
  <div className="relative group flex flex-col items-start gap-4 w-full rounded-3xl px-6 py-6 text-white bg-gray-900/80 backdrop-blur-lg border border-gray-700 transition-all duration-500 hover:scale-105 hover:border-purple-500 hover:shadow-xl hover:shadow-purple-500/30">
    {/* Hover glow */}
    <div className="absolute inset-0 rounded-3xl -z-10 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-tr from-purple-800/40 to-blue-700/40 blur-xl"></div>
    <h1 className="text-neutral-300 text-xl font-semibold group-hover:text-purple-300 transition-colors">
      {section.title}
    </h1>
    <div className="flex flex-wrap justify-center items-center w-full gap-3">
      {section.skills.map((skill, index) => (
        <span
          key={index}
          className="text-neutral-400 bg-gray-800 px-3 py-1 rounded-full text-sm transition-all duration-300 hover:text-white hover:bg-purple-700 hover:scale-110"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

export default About;
