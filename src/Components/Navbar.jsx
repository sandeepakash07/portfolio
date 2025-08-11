import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const features = ['About', 'Project', 'Articles', 'Contacts'];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="flex justify-between md:justify-evenly items-center py-4 px-6 text-white">
        
        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold font-[open-sans] text-purple-400 drop-shadow-lg hover:text-purple-300 transition">
            Sandeep
          </h1>
          <span className="text-xl font-semibold text-blue-400 hover:text-blue-300 transition">
            Akash
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-lg font-semibold">
          {features.map((item, index) => (
            <div
              key={index}
              className="relative group cursor-pointer transition"
            >
              {item}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-purple-400 group-hover:w-full transition-all duration-300"></span>
            </div>
          ))}
        </div>

        {/* Language Option */}
        <div className="hidden md:block text-lg font-semibold">
          <div className="flex gap-2">
            <h1 className="text-xl underline underline-offset-4 font-semibold">En</h1>
            <h1 className="text-lg font-thin">Ge</h1>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div
          className="md:hidden cursor-pointer px-3"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-black/90 text-white flex flex-col items-center gap-4 py-4 transition-all duration-500 ease-in-out overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {features.map((item, index) => (
          <div key={index} className="text-lg font-semibold hover:text-purple-400 transition">
            {item}
          </div>
        ))}
        <div className="flex gap-2">
          <h1 className="text-xl underline underline-offset-4 font-semibold">En</h1>
          <h1 className="text-lg font-thin">Ge</h1>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
