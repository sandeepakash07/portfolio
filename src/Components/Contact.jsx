import { FaGithub, FaLinkedin, FaTelegram, FaFacebook, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Contacts = () => {
  const links = [
    { icon: <FaGithub />, text: "Github", link: "https://www.github.com/sandeepakash_" },
    { icon: <FaLinkedin />, text: "LinkedIn", link: "https://www.linkedin.com/in/sandeepaakash" },
    { icon: <MdEmail />, text: "E-mail", link: "mailto:sandeepakash1601@gmail.com" },
    { icon: <FaTelegram />, text: "Telegram", link: "https://t.me/sandhipakash" },
    { icon: <FaInstagram />, text: "Instagram", link: "https://www.instagram.com/sandeepakash_" },
  ];

  return (
    <footer className="bg-black text-white border-t border-gray-800 h-[50vh] flex items-center px-16">
      <div className="flex w-full justify-between items-center">
        
        {/* Left Section */}
        <div>
          <h1 className="text-6xl font-bold tracking-tight">
            Sandeep <br /> Akash
          </h1>
          <p className="text-gray-400 mt-2 text-lg">Full-stack Developer</p>

          {/* Social Links */}
          <div className="flex gap-4 mt-6 flex-wrap">
            {links.map((btn, idx) => (
              <a
                key={idx}
                href={btn.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center cursor-pointer gap-2 px-4 py-2 border border-gray-700 rounded-full hover:bg-gray-800 transition"
              >
                {btn.icon}
                <span className="text-sm">{btn.text}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="text-right max-w-sm">
          <h3 className="text-lg text-gray-400 tracking-widest">.../Contacts...</h3>
          
          <nav className="flex gap-6 justify-end mt-2 text-sm text-gray-300">
            <a href="#main" className="hover:text-white">Main</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#articles" className="hover:text-white">Articles</a>
          </nav>

          {/* Passion Quote */}
          <div className="border border-gray-800 rounded-lg p-4 mt-4 inline-block text-left bg-gray-900">
            <p className="text-sm text-gray-300">
              💻 I don’t just write code — I craft experiences ✨  
              fueled by ❤️ and a lot of late nights ☕
            </p>
          </div>

          {/* Download Resume Button */}
          <a
            href="/CV.pdf"
            download
            className="inline-block mt-6 px-6 py-2 border border-gray-700 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            📄 Download Resume
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Contacts;
