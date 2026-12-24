import { useState, useEffect } from "react";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Services", id: "services" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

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
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="navbar bg-[#070b14] text-white border-b border-cyan-400/10 px-6 md:px-12 lg:px-16 sticky top-0 z-50">
      {/* LOGO */}
      <div className="navbar-start">
        <a
          href="#home"
          className="text-2xl md:text-3xl font-bold text-cyan-400"
        >
          Abu Taiab<span className="text-white">.</span>
        </a>
      </div>

      {/* NAVIGATION LINKS */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-2">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`font-semibold transition-all duration-300 ${
                  activeSection === link.id
                    ? "text-cyan-400 bg-cyan-400/10 border-b-2 border-cyan-400 rounded-none"
                    : "text-gray-300 hover:text-cyan-400"
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* HIRE ME BUTTON */}
      <div className="navbar-end">
        <a
          href="#contact"
          className="btn bg-cyan-400 text-slate-950 border-none hover:bg-cyan-300 font-bold px-6"
        >
          Hire Me
        </a>
      </div>
    </div>
  );
};

export default Navbar;
