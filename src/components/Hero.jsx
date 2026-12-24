import profile from "../assets/official_photo.png";

import {
  FaGithub,
  FaFacebook,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
  FaTelegramPlane,
  FaDownload,
} from "react-icons/fa";

import { ArrowRight } from "lucide-react";

const Hero = () => {
  const socialLinks = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      link: "https://github.com/abutaiab2021",
    },
    {
      name: "Facebook",
      icon: <FaFacebook />,
      link: "YOUR_FACEBOOK_URL",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      link: "YOUR_LINKEDIN_URL",
    },
    {
      name: "Email",
      icon: <FaEnvelope />,
      link: "mailto:YOUR_EMAIL",
    },
    {
      name: "WhatsApp",
      icon: <FaWhatsapp />,
      link: "https://wa.me/YOUR_PHONE_NUMBER",
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[calc(100vh-80px)] bg-[#030b17] text-white flex items-center px-6 md:px-12 lg:px-20 py-16"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 left-1/3 w-96 h-64 bg-blue-600/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-cyan-400 text-lg md:text-xl font-bold tracking-[5px] mb-5">
            HELLO, I'M
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4">
            Hi, I'm <span className="text-cyan-400">Abu Taiab</span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-bold mb-6">
            Software Developer
          </h2>

          <div className="w-20 h-1.5 bg-cyan-400 rounded-full mb-6 shadow-[0_0_15px_#06b6d4]"></div>

          <p className="text-gray-300 text-base md:text-lg leading-8 max-w-2xl mb-9">
            I am a software developer with 8 years of professional IT
            experience. I specialize in Oracle APEX, Oracle Database and PL/SQL.
            Currently expanding my skills in modern frontend development with
            React.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#projects"
              className="btn rounded-full px-8 h-14 bg-cyan-400 border-none text-slate-950 text-base hover:bg-cyan-300 hover:shadow-[0_0_25px_#06b6d4]"
            >
              <FaTelegramPlane size={20} />
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="btn rounded-full px-8 h-14 bg-transparent border-2 border-cyan-400 text-white text-base hover:bg-cyan-400 hover:text-black"
            >
              <FaDownload size={18} />
              Download CV
            </a>
          </div>

          {/* SOCIAL MEDIA */}
          <div>
            <div className="flex items-center gap-5 mb-6">
              <h3 className="text-gray-300 font-bold tracking-[3px] text-sm md:text-base whitespace-nowrap">
                CONNECT WITH ME
              </h3>

              <div className="h-px bg-gradient-to-r from-cyan-400 to-transparent flex-1"></div>
            </div>

            <div className="flex flex-wrap gap-6 md:gap-8">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel={social.name === "Email" ? undefined : "noreferrer"}
                  aria-label={social.name}
                  className="flex flex-col items-center gap-2 text-cyan-400 hover:text-white hover:-translate-y-2 transition duration-300"
                >
                  <span className="text-3xl md:text-4xl">{social.icon}</span>

                  <span className="text-sm text-gray-300">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PROFILE IMAGE */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 md:w-[420px] md:h-[420px] lg:w-[490px] lg:h-[490px] flex items-center justify-center">
            {/* OUTER GLOW */}
            <div className="absolute inset-0 rounded-full border border-cyan-400/30 shadow-[0_0_50px_#06b6d430]"></div>

            {/* ROTATING RING */}
            <div className="absolute inset-3 rounded-full border-[7px] border-cyan-400 border-l-transparent border-r-transparent animate-spin [animation-duration:12s]"></div>

            {/* IMAGE BORDER */}
            <div className="relative w-[88%] h-[88%] rounded-full p-2 border-[6px] border-cyan-400 shadow-[0_0_35px_#06b6d4,0_0_70px_#06b6d450]">
              <img
                src={profile}
                alt="Abu Taiab - Software Developer"
                className="w-full h-full object-cover object-top rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
