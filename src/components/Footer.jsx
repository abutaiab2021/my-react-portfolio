import lightLogo from "../assets/light_logo.png";
import darkLogo from "../assets/dark_logo.png";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = ({ theme }) => {
  const currentYear = new Date().getFullYear();
  const currentLogo = theme === "navy" ? darkLogo : lightLogo;

  const quickLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Services", id: "services" },
    { name: "Experiences", id: "experiences" },
    { name: "Trainings", id: "trainings" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      url: "https://github.com/",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin />,
      url: "https://www.linkedin.com/",
      label: "LinkedIn",
    },
    {
      icon: <FaFacebook />,
      url: "https://www.facebook.com/",
      label: "Facebook",
    },
    {
      icon: <FaEnvelope />,
      url: "mailto:your-email@example.com",
      label: "Email",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-base-200 text-base-content border-t border-base-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* BRAND SECTION */}
          <div>
            <a href="#home" className="flex items-center gap-3 mb-5">
              <img
                src={currentLogo}
                alt="Abu Taiab Logo"
                className="w-32 h-16 object-contain"
              />

              <span className="text-2xl font-bold">
                Abu <span className="text-primary">Taiab.</span>
              </span>
            </a>

            <p className="text-base-content/70 leading-7 max-w-sm">
              Passionate Software Developer specializing in modern web
              applications, Oracle technologies, and creating meaningful digital
              experiences.
            </p>

            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={
                    social.url.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel="noreferrer"
                  aria-label={social.label}
                  className="btn btn-circle btn-outline btn-primary
                  hover:scale-110 transition duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>

            <ul className="grid grid-cols-2 gap-4">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-base-content/70 hover:text-primary
                    transition duration-300"
                  >
                    → {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT SECTION */}
          <div>
            <h3 className="text-xl font-bold mb-6">Get In Touch</h3>

            <p className="text-base-content/70 leading-7 mb-5">
              Have a project or collaboration idea? Let's connect and build
              something amazing.
            </p>

            <a href="#contact" className="btn btn-primary rounded-full px-7">
              Contact Me →
            </a>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-base-300 mt-12 pt-6">
          <div
            className="flex flex-col md:flex-row
          justify-between items-center gap-4"
          >
            <p className="text-sm text-base-content/60 text-center">
              © {currentYear} Abu Taiab. All Rights Reserved.
            </p>

            <p className="text-sm text-base-content/60">
              Designed & Developed with <span className="text-primary">♥</span>{" "}
              by Abu Taiab
            </p>

            {/* BACK TO TOP */}
            <button
              onClick={scrollToTop}
              className="btn btn-circle btn-primary"
              aria-label="Back to top"
              title="Back to top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
