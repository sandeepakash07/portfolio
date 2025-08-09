import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; // icons for open/close

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const features = ['About', 'Project', 'Articles', 'Contacts'];

  return (
    <div className="flex justify-between md:justify-evenly items-center py-6 px-4 text-white relative bg-black">
      
      {/* Brand */}
      <div>
        <h1 className="text-2xl font-bold font-[open-sans]">Sandeep</h1>
        <span className="text-xl font-semibold">Akash</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex justify-center items-center gap-4 text-lg font-semibold">
        {features.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>

      {/* Language Option */}
      <div className="hidden md:block lang text-lg font-semibold">
        <h1 className="text-xl underline underline-offset-auto font-semibold">
          En
        </h1>
        <h1 className="text-lg font-thin">Ge</h1>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden cursor-pointer px-5" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-black text-white flex flex-col items-center gap-4 py-4 z-50">
          {features.map((item, index) => (
            <div key={index} className="text-lg font-semibold">
              {item}
            </div>
          ))}
          <div className="lang text-lg font-semibold flex gap-2">
            <h1 className="text-xl underline underline-offset-auto font-semibold">
              En
            </h1>
            <h1 className="text-lg font-thin">Ge</h1>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
