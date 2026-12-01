
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
   const navigate = useNavigate();

  const navlinks = [
    { name: "Home", href: "#home" },
    { name: "Food Partners", href: "#food_partners" },
    { name: "Map", href: "#map" },
    { name: "How it Works", href: "#how_it_works" },
  ];
 

  return (
    <nav className="w-full sticky top-0 z-50 bg-[#E8F0E9] shadow-md">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div>
          <a href="#home" className="flex items-center">
            <img
              src="/images/ae5e619f-9be7-48d3-880c-90047da10686-removebg-preview.png"
              alt="ShareAPlate"
              className="w-40 h-15 object-contain"
            />
          </a>
        </div>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center gap-7">
          {navlinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
                px-4 py-2
                text-lg font-semibold
                text-[#174E37]
                border-2 border-transparent
                rounded-lg
                hover:bg-[#92B49A]
                hover:text-[#174E37]
                hover:border-[#174E37]
                hover:scale-105
                transition-all duration-300 ease-in-out
                inline-block
              "
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP BUTTONS */}
        <div className="hidden md:flex items-center gap-4">

          {/* LANGUAGE BUTTON */}
          <button
            className="
              px-4 py-2 rounded-lg
              border border-[#174E37]
              text-[#174E37] font-semibold
              transition-all duration-300
              hover:bg-[#92B49A]
            "
          >
            தமிழ்
          </button>

          {/* LOGIN BUTTON */}
          <button
  type="button"
  onClick={() => navigate("/login")}
  className="
    px-6 py-2 rounded-lg
    bg-[#174E37]
    text-white font-semibold
    shadow-sm
    transition-all duration-300
    hover:bg-[#245C40]
    hover:shadow-lg
    hover:-translate-y-0.5
  "
>
  Login
</button>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="
            md:hidden text-[#174E37] text-3xl
            font-semibold
            transition-transform duration-300
            hover:scale-110
          "
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? "×" : "☰"}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`
          md:hidden overflow-hidden
          bg-[#E8F0E9]
          transition-all duration-300 ease-in-out
          ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="flex flex-col items-center gap-5 px-6 pb-6 pt-3">

          {navlinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="
                text-[#174E37] font-semibold text-base
                transition-all duration-300
                hover:text-[#245C40]
                hover:scale-105
              "
            >
              {link.name}
            </a>
          ))}

          {/* MOBILE BUTTONS */}
          <div className="flex items-center gap-4 pt-2">

            <button
              className="
                px-4 py-2 rounded-lg
                border border-[#174E37]
                text-[#174E37] font-semibold
                transition-all duration-300
                hover:bg-[#92B49A]
              "
            >
              தமிழ்
            </button>
<button
  type="button"
  onClick={() => {
    setIsOpen(false);
    navigate("/login");
  }}
  className="
    px-5 py-2 rounded-lg
    bg-[#174E37]
    text-white font-semibold
    transition-all duration-300
    hover:bg-[#245C40]
  "
>
  Login
</button>

          </div>

        </div>
      </div>

    </nav>
  );
};

export default Navbar;