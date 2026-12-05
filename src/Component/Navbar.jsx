import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navlinks = [
    { name: "Home", href: "#home" },
    { name: "Food Partners", href: "#food_partners" },
    { name: "Map", href: "#map" },
    { name: "How it Works", href: "#how-it-works" },
  ];

  const handleLogin = () => {
    setIsOpen(false);
    navigate("/login");
  };

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#EAF3E8]/95 backdrop-blur-xl border-b border-[#174E37]/10 shadow-sm">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="h-20 flex items-center justify-between">

          {/* LOGO */}
          <a
            href="#home"
            className="flex items-center shrink-0"
          >
            <img
              src="/images/ae5e619f-9be7-48d3-880c-90047da10686-removebg-preview.png"
              alt="ShareAPlate Logo"
              className="w-36 sm:w-40 h-16 object-contain"
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-2 bg-white/60 p-1.5 rounded-full border border-[#174E37]/10">

            {navlinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="
                  px-5 py-2.5
                  text-sm font-semibold
                  text-[#315C43]
                  rounded-full
                  transition-all duration-300
                  hover:bg-[#DCEBDD]
                  hover:text-[#174E37]
                "
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-3">

            {/* LANGUAGE */}
            <button
              type="button"
              className="
                px-4 py-2.5
                rounded-full
                text-sm font-semibold
                text-[#174E37]
                border border-[#174E37]/20
                hover:bg-[#DCEBDD]
                transition-all duration-300
              "
            >
              தமிழ்
            </button>

            {/* LOGIN */}
            <button
              type="button"
              onClick={handleLogin}
              className="
                group flex items-center gap-2
                px-6 py-3
                rounded-full
                bg-[#174E37]
                text-white text-sm font-semibold
                shadow-md
                hover:bg-[#286344]
                hover:shadow-lg
                hover:-translate-y-0.5
                transition-all duration-300
              "
            >
              Login
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="
              lg:hidden
              w-11 h-11
              flex items-center justify-center
              rounded-xl
              bg-[#DCEBDD]
              text-[#174E37]
              text-2xl
              hover:bg-[#B7D96C]
              transition-all duration-300
            "
          >
            {isOpen ? "×" : "☰"}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}
        <div
          className={`
            lg:hidden overflow-hidden
            transition-all duration-300 ease-in-out
            ${
              isOpen
                ? "max-h-96 opacity-100 pb-6"
                : "max-h-0 opacity-0"
            }
          `}
        >

          <div className="flex flex-col gap-2 pt-3 border-t border-[#174E37]/10">

            {navlinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleNavClick}
                className="
                  px-5 py-3
                  rounded-xl
                  text-[#315C43]
                  font-semibold text-sm
                  hover:bg-[#DCEBDD]
                  hover:text-[#174E37]
                  transition-all duration-300
                "
              >
                {link.name}
              </a>
            ))}

            {/* MOBILE ACTIONS */}
            <div className="flex items-center gap-3 pt-3">

              <button
                type="button"
                className="
                  flex-1 py-3
                  rounded-full
                  border border-[#174E37]/20
                  text-[#174E37]
                  font-semibold text-sm
                  hover:bg-[#DCEBDD]
                  transition-all duration-300
                "
              >
                தமிழ்
              </button>

              <button
                type="button"
                onClick={handleLogin}
                className="
                  flex-1 py-3
                  rounded-full
                  bg-[#174E37]
                  text-white
                  font-semibold text-sm
                  hover:bg-[#286344]
                  transition-all duration-300
                "
              >
                Login →
              </button>

            </div>

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;
