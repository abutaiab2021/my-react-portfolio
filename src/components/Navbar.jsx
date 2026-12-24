
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Services", id: "services" },
    { name: "Experiences", id: "experiences" },
    { name: "Trainings", id: "trainings" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const sections = menuItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#070b14]/95 backdrop-blur-md border-b border-cyan-400/20">

      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">

        {/* LOGO + NAME */}
        <a href="#home" className="flex items-center gap-3 shrink-0 group">
          <img
            src={logo}
            alt="Abu Taiab Logo"
            className="w-24 h-16 object-contain transition duration-300 group-hover:scale-110"
          />

          <span className="text-xl md:text-3xl font-bold text-white whitespace-nowrap">
            Abu <span className="text-cyan-400">Taiab.</span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION MENU */}
        <ul className="hidden md:flex items-center gap-7 lg:gap-9">
          {menuItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`relative py-3 transition duration-300
                  ${activeSection === item.id
                    ? "text-cyan-400 font-bold"
                    : "text-gray-300 hover:text-cyan-400"
                  }
                `}
              >
                {item.name}

                {/* ACTIVE UNDERLINE */}
                <span
                  className={`absolute left-0 -bottom-1 h-1 bg-cyan-400 rounded-full transition-all duration-300
                    ${activeSection === item.id
                      ? "w-full shadow-[0_0_12px_#22d3ee]"
                      : "w-0"
                    }
                  `}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* HIRE ME BUTTON - DESKTOP */}
        <a
          href="#contact"
          className="hidden md:inline-flex btn bg-cyan-400 text-black border-none rounded-full px-7 hover:bg-cyan-300 hover:shadow-[0_0_20px_#22d3ee] transition duration-300"
        >
          Hire Me →
        </a>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-cyan-400 text-2xl p-2"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#070b14] border-t border-cyan-400/20 shadow-xl transition-all duration-300 overflow-hidden ${isOpen
          ? "max-h-[450px] opacity-100 visible"
          : "max-h-0 opacity-0 invisible"
          }`}
      >
        <ul className="flex flex-col px-6 py-4 gap-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsOpen(false);
                }}
                className={`block py-3 px-4 rounded-lg transition duration-300 ${activeSection === item.id
                  ? "bg-cyan-400/10 text-cyan-400 font-bold"
                  : "text-gray-300 hover:bg-cyan-400/10 hover:text-cyan-400"
                  }`}
              >
                {item.name}
              </a>
            </li>
          ))}

          {/* HIRE ME - MOBILE */}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-cyan-400 text-black font-bold py-3 rounded-full hover:bg-cyan-300 transition"
            >
              Hire Me →
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
