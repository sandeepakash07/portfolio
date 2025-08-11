import React from "react";

const Projects = () => {
  const projects = [
    {
      name: "NFT Art Gallery",
      description: "A decentralized art platform for royalty transformation using blockchain.",
      year: "2025",
    },
    {
      name: "Blogging Site",
      description: "A feature-rich blogging platform with markdown support and SEO optimization.",
      year: "2024",
    },
    {
      name: "Notes Maker",
      description: "A MERN stack web app for creating, organizing, and searching notes instantly.",
      year: "2024",
    },
    {
      name: "Cryptm 2025",
      description: "A futuristic crypto dashboard with real-time market tracking and Web3 wallet integration.",
      year: "2025",
    },
  ];
   projects.sort((a, b) => b.year - a.year);

  return (
    <section className="min-h-screen flex flex-col justify-evenly items-center gap-10 text-center bg-black">
      {/* Title */}
      <div className="flex flex-col items-center gap-4 text-white px-4 py-6">
        <h1 className="text-3xl font-bold text-neutral-300">
          .../Projects Showcase...
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl">
          A glimpse into my creations — blending creativity, code, and cutting-edge tech.
        </p>
      </div>

      {/* Projects Table */}
      <div className="relative overflow-x-auto shadow-lg rounded-3xl border border-gray-700 bg-gray-900/80 backdrop-blur-lg w-11/12 lg:w-2/3">
        {/* Glow Effect */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-900/30 via-transparent to-purple-900/30 blur-2xl animate-pulse"></div>

        <table className="w-full text-sm text-left text-gray-400">
          <thead className="text-xs uppercase bg-gray-800 text-gray-300">
            <tr>
              <th scope="col" className="px-6 py-3">Year</th>
              <th scope="col" className="px-6 py-3">Project</th>
              <th scope="col" className="px-6 py-3">Description</th>
            </tr>
          </thead>
          <tbody>
            {projects.length > 0 ? (
              projects.map((proj, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-700 hover:bg-cyan-800/20 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-white">{proj.year}</td>
                  <td className="px-6 py-4">{proj.name}</td>
                  <td className="px-6 py-4">{proj.description}</td>
                </tr>
              ))
            ) : (
              <tr className="border-b border-gray-700">
                <td colSpan="3" className="px-6 py-4 text-center text-gray-500">
                  No Projects Listed
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Projects;
