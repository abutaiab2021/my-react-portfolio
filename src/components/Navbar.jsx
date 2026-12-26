import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";

import lightLogo from "../assets/light_logo.png";
import darkLogo from "../assets/dark_logo.png";

const Navbar = ({ theme, toggleTheme }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  const currentLogo = theme === "navy" ? darkLogo : lightLogo;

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

  // ACTIVE SECTION DETECTION
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollPosition + windowHeight >= documentHeight - 10) {
        setActiveSection("contact");
        return;
      }

      let currentSection = "home";

      menuItems.forEach((item) => {
        const section = document.getElementById(item.id);

        if (section && scrollPosition + 150 >= section.offsetTop) {
          currentSection = item.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-base-100/95 backdrop-blur-md border-b border-base-300">
      {/* NAVBAR MAIN CONTAINER */}
      <div className="max-w-[1600px] mx-auto px-6 py-2 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* LEFT: LOGO + NAME */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 group justify-self-start"
        >
          <img
            src={currentLogo}
            alt="Abu Taiab Logo"
            className="w-20 h-16 object-contain transition duration-300 group-hover:scale-110"
          />

          <span className="text-xl md:text-3xl font-bold text-base-content whitespace-nowrap">
            Abu <span className="text-primary">Taiab.</span>
          </span>
        </a>

        {/* CENTER: DESKTOP NAVIGATION */}
        <ul className="hidden lg:flex items-center justify-center gap-5 xl:gap-7">
          {menuItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`relative py-3 whitespace-nowrap transition duration-300 ${
                  activeSection === item.id
                    ? "text-primary font-bold"
                    : "text-base-content/70 hover:text-primary"
                }`}
              >
                {item.name}

                {/* ACTIVE UNDERLINE */}
                <span
                  className={`absolute left-0 -bottom-1 h-1 bg-primary rounded-full transition-all duration-300 ${
                    activeSection === item.id
                      ? "w-full shadow-[0_0_12px_#22d3ee]"
                      : "w-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* RIGHT: HIRE ME + THEME TOGGLE */}
        <div className="hidden lg:flex items-center justify-end gap-4">
          <a
            href="#contact"
            onClick={() => setActiveSection("contact")}
            className="btn btn-primary rounded-full px-7 transition duration-300"
          >
            Hire Me →
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="btn btn-circle btn-outline btn-primary"
            aria-label="Change website theme"
            title={
              theme === "navy" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
          >
            {theme === "navy" ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        {/* MOBILE THEME TOGGLE */}
        <button
          type="button"
          onClick={toggleTheme}
          className="lg:hidden btn btn-circle btn-outline btn-primary justify-self-end"
          aria-label="Change website theme"
        >
          {theme === "navy" ? <FaSun /> : <FaMoon />}
        </button>

        {/* MOBILE HAMBURGER */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-primary text-2xl p-2 justify-self-end"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-base-100 border-t border-base-300 shadow-xl transition-all duration-300 overflow-hidden ${
          isOpen
            ? "max-h-[500px] opacity-100 visible"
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
                className={`block py-3 px-4 rounded-lg transition duration-300 ${
                  activeSection === item.id
                    ? "bg-primary/10 text-primary font-bold"
                    : "text-base-content/70 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {item.name}
              </a>
            </li>
          ))}

          {/* MOBILE HIRE ME */}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={() => {
                setActiveSection("contact");
                setIsOpen(false);
              }}
              className="btn btn-primary w-full rounded-full"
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
