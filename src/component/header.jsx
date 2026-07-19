import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FiArrowUpRight } from "react-icons/fi";
import { motion } from "framer-motion";
import logo from "../assets/EzridelogoNew.png";
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const scroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", scroll);

    return () => window.removeEventListener("scroll", scroll);
  }, []);

  const navItems = [
    "Home",
    "Fleet",
    "Services",
    "Luxury Cars",
    "About",
    "Contact",
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        scrolled
          ? "bg-white/10 backdrop-blur-2xl border-b border-white/10 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="h-24 flex items-center justify-between">

          {/* Logo */}

          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-black tracking-widest cursor-pointer"
          >
            {/* <span className="text-yellow-400">EAZY</span>
            <span className="text-white">RIDE</span> */}
            <img src={logo} />
          </motion.h1>

          {/* Desktop Menu */}

          <ul className="hidden lg:flex items-center gap-10">

            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="group relative text-white uppercase tracking-[3px] text-sm font-semibold"
                >
                  {item}

                  <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-yellow-400 transition-all duration-500 group-hover:w-full"></span>
                </a>
              </li>
            ))}

          </ul>

          {/* Right Side */}

          <div className="hidden lg:flex items-center gap-5">

            {/* <button className="px-7 py-3 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black duration-500">
              Login
            </button> */}

            <button className="group px-7 py-3 rounded-full bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-black font-bold flex items-center gap-2 hover:scale-105 duration-500 shadow-[0_0_40px_rgba(255,215,0,.4)]">

              Book Now

              <FiArrowUpRight className="group-hover:rotate-45 duration-300" />

            </button>

          </div>

          {/* Mobile */}

          <button
            className="lg:hidden text-white text-4xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      <div
        className={`fixed inset-0 bg-black/95 backdrop-blur-xl flex flex-col justify-center items-center gap-10 transition-all duration-700 ${
          isOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
      >
        {navItems.map((item) => (
          <a
            key={item}
            href="#"
            className="text-4xl text-white uppercase font-bold tracking-[5px] hover:text-yellow-400 duration-300"
            onClick={() => setIsOpen(false)}
          >
            {item}
          </a>
        ))}

        <button className="mt-10 px-8 py-4 rounded-full bg-yellow-400 text-black text-lg font-bold">
          Book Now
        </button>
      </div>
    </header>
  );
};

export default Header;