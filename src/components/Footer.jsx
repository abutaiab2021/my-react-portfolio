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
      {/* MAIN CONTAINER - MATCH NAVBAR WIDTH */}
      <div className="max-w-[1600px] w-full mx-auto px-6 py-14">
        {/* FOOTER CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {/* BRAND SECTION */}
          <div>
            <a
              href="#home"
              className="flex items-center gap-3 mb-5 group w-fit"
            >
              <img
                src={currentLogo}
                alt="Abu Taiab Logo"
                className="w-28 h-16 object-contain transition duration-300 group-hover:scale-110"
              />

              <span className="text-2xl font-bold whitespace-nowrap">
                Abu <span className="text-primary">Taiab.</span>
              </span>
            </a>

            <p className="text-base-content/70 leading-7 max-w-sm">
              Passionate Software Developer specializing in modern web
              applications, Oracle technologies, and creating meaningful digital
              experiences.
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex flex-wrap gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={
                    social.url.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel="noopener noreferrer"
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

            <ul className="grid grid-cols-2 gap-x-8 gap-y-4">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-base-content/70 hover:text-primary
                    transition duration-300 inline-flex items-center gap-2"
                  >
                    <span className="text-primary">→</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT SECTION */}
          <div>
            <h3 className="text-xl font-bold mb-6">Get In Touch</h3>

            <p className="text-base-content/70 leading-7 mb-5 max-w-sm">
              Have a project or collaboration idea? Let's connect and build
              something amazing.
            </p>

            <a
              href="#contact"
              className="btn btn-primary rounded-full px-7
              hover:scale-105 transition duration-300"
            >
              Contact Me →
            </a>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="border-t border-base-300 mt-12 pt-6">
          <div
            className="flex flex-col md:flex-row
          justify-between items-center gap-4"
          >
            <p className="text-sm text-base-content/60 text-center">
              © {currentYear} Abu Taiab. All Rights Reserved.
            </p>

            <p className="text-sm text-base-content/60 text-center">
              Designed & Developed with <span className="text-primary">♥</span>{" "}
              by Abu Taiab
            </p>

            {/* BACK TO TOP */}
            <button
              onClick={scrollToTop}
              className="btn btn-circle btn-primary
              hover:scale-110 transition duration-300"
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
