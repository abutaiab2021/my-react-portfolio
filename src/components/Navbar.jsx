const Navbar = () => {
  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <div className="navbar sticky top-0 z-50 bg-[#0b1119]/95 backdrop-blur-md border-b border-cyan-400/20 px-6 md:px-12 lg:px-20">
      {/* Logo */}
      <div className="navbar-start">
        <a
          href="#home"
          className="text-2xl md:text-3xl font-extrabold tracking-wide text-cyan-400 hover:text-cyan-300 transition duration-300"
        >
          Abu Taiab<span className="text-white">.</span>
        </a>
      </div>

      {/* Desktop Navigation */}
      <div className="navbar-center hidden lg:flex">
        <ul className="flex items-center gap-8">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                className="relative text-gray-300 font-medium hover:text-cyan-400 transition duration-300 group py-2"
              >
                {item.name}

                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Side */}
      <div className="navbar-end gap-3">
        <a
          href="#contact"
          className="hidden sm:flex btn bg-cyan-400 text-slate-950 border-none font-bold px-6 rounded-lg hover:bg-cyan-300 hover:shadow-[0_0_20px_#22d3ee] transition duration-300"
        >
          Hire Me
        </a>

        {/* Mobile Menu */}
        <div className="dropdown dropdown-end lg:hidden">
          <button
            tabIndex={0}
            className="btn btn-ghost text-cyan-400 text-xl"
            aria-label="Open navigation menu"
          >
            ☰
          </button>

          <ul
            tabIndex={0}
            className="dropdown-content menu bg-[#111c28] text-gray-200 rounded-box z-50 mt-4 w-52 p-3 shadow-xl border border-cyan-400/20"
          >
            {navLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.link}
                  className="hover:text-cyan-400 hover:bg-cyan-400/10"
                >
                  {item.name}
                </a>
              </li>
            ))}

            <li className="sm:hidden">
              <a href="#contact" className="text-cyan-400">
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
