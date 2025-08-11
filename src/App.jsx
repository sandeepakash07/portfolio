import Hero from './Components/Hero';
import Navbar from './Components/Navbar';
import About from './Components/About';
import WorkExperience from './Components/WorkExperience';
import Projects from './Components/Projects';
import Contacts from './Components/Contact';
function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Async Glow Blobs */}
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-purple-800/30 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-blue-800/30 blur-3xl animate-pulse delay-500"></div>
        <div className="absolute top-[30%] left-[50%] w-[400px] h-[400px] rounded-full bg-pink-700/20 blur-2xl animate-pulse delay-1000"></div>
      </div>

      {/* Main Content */}
      <Navbar />
      <Hero />
      <About />
      <WorkExperience/>
      <Projects/>
      <Contacts />

    </div>
  );
}

export default App;
