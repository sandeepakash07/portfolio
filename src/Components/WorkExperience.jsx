import React from "react";

const WorkExperience = () => {
  const experiences = [
  ];

  return (
    <section className="min-h-screen flex flex-col justify-evenly items-center gap-10 text-center bg-black px-4 py-12">
      {/* Title */}
      <div className="flex flex-col items-center gap-4 text-white">
        <h1 className="text-3xl font-bold text-neutral-300">
          .../Work Experience...
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl">
          Here’s my professional journey so far — building, shipping, and solving problems.
        </p>
      </div>

      {/* Experience Table */}
      <div className="relative w-11/12 lg:w-2/3 rounded-3xl border border-gray-700 bg-gray-900/70 backdrop-blur-xl shadow-[0_0_40px_-10px_rgba(168,85,247,0.7)] overflow-hidden">
        {/* Glow Layer */}
        <div className="absolute inset-0 pointer-events-none  blur-2xl "></div>

        <table className="w-full text-sm text-left text-gray-300 relative z-10">
          <thead className="uppercase text-gray-300 bg-gray-800/70">
            <tr>
              <th scope="col" className="px-6 py-4">Year</th>
              <th scope="col" className="px-6 py-4">Company</th>
              <th scope="col" className="px-6 py-4">Role</th>
            </tr>
          </thead>
          <tbody>
            {experiences.length > 0 ? (
              experiences.map((exp, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-700 hover:bg-purple-800/30 transition-colors duration-300"
                >
                  <td className="px-6 py-4 font-medium text-white">{exp.year}</td>
                  <td className="px-6 py-4">{exp.company}</td>
                  <td className="px-6 py-4">{exp.role}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-6 py-4 text-center text-xl text-gray-500">
                  No Experience Listed
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default WorkExperience;
