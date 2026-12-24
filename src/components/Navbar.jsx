import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <div className="navbar sticky top-0 z-50 bg-[#07111c] border-b border-cyan-400/20 px-6 md:px-12">
      {/* LEFT LOGO */}
      <div className="navbar-start">
        <a href="#home" className="flex items-center gap-4">
          <img src={logo} alt="AT Logo" className="w-16 h-14 object-contain" />

          <div className="h-10 w-px bg-gray-600"></div>

          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Abu <span className="text-cyan-400">Taiab.</span>
          </h1>
        </a>
      </div>

      {/* CENTER MENU */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-3 text-base">
          {["Home", "About", "Skills", "Services", "Projects", "Contact"].map(
            (item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-cyan-400 font-medium hover:bg-transparent"
                >
                  {item}
                </a>
              </li>
            ),
          )}
        </ul>
      </div>

      {/* RIGHT BUTTON */}
      <div className="navbar-end">
        <a
          href="#contact"
          className="btn bg-cyan-400 text-slate-950 border-none rounded-full px-7 hover:bg-cyan-300"
        >
          Hire Me →
        </a>
      </div>
    </div>
  );
};

export default Navbar;
