
import profile from "../assets/profile.webp";

import {
  FaGithub,
  FaFacebook,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
  FaTelegramPlane,
  FaDownload,
} from "react-icons/fa";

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
      link: "https://www.facebook.com/",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/abutaiab/",
    },
    {
      name: "Email",
      icon: <FaEnvelope />,
      link: "mailto:abutaiabcse95@gmail.com",
    },
    {
      name: "WhatsApp",
      icon: <FaWhatsapp />,
      link: "https://wa.me/8801686087468",
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[calc(100vh-80px)] bg-base-100 text-base-content flex items-center px-6 md:px-12 lg:px-20 pt-28 md:pt-32 pb-16 transition-colors duration-300"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 left-1/3 w-96 h-64 bg-primary/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4 text-base-content">
            Hi, I'm{" "}
            <span className="text-primary">
              Abu Taiab
            </span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-bold mb-6 text-base-content">
            Software Developer
          </h2>

          <div className="w-20 h-1.5 bg-primary rounded-full mb-6 shadow-[0_0_15px_#06b6d4]"></div>

          <p className="text-base md:text-lg leading-8 max-w-2xl mb-9 text-base-content/80">
            I am a software developer with 8 years of professional IT
            experience. I specialize in Oracle APEX, Oracle Database and PL/SQL.
            Currently expanding my skills in modern frontend development with
            React.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-4 mb-10">

            {/* VIEW PROJECTS */}
            <a
              href="#projects"
              className="btn btn-primary rounded-full px-8 h-14 text-base"
            >
              <FaTelegramPlane size={20} />
              View Projects
            </a>

            {/* DOWNLOAD CV */}
            <a
              href="/resume.pdf"
              download
              className="btn btn-outline btn-primary rounded-full px-7 h-14 text-base"
            >
              <FaDownload size={18} />
              Download CV
            </a>

          </div>

          {/* SOCIAL MEDIA */}
          <div>
            <div className="flex items-center gap-5 mb-6">

              <h3 className="text-base-content/80 font-bold tracking-[3px] text-sm md:text-base whitespace-nowrap">
                CONNECT WITH ME
              </h3>

              <div className="h-px bg-gradient-to-r from-primary to-transparent flex-1"></div>
            </div>

            <div className="flex flex-wrap gap-6 md:gap-8">

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel={social.name === "Email" ? undefined : "noreferrer"}
                  aria-label={social.name}
                  className="flex flex-col items-center gap-2 text-primary hover:text-base-content hover:-translate-y-2 transition duration-300"
                >
                  <span className="text-3xl md:text-4xl">
                    {social.icon}
                  </span>

                  <span className="text-sm text-base-content/70">
                    {social.name}
                  </span>
                </a>
              ))}

            </div>
          </div>
        </div>

        {/* RIGHT PROFILE IMAGE */}
        <div className="flex justify-center lg:justify-end">

          <div className="relative w-72 h-72 md:w-[420px] md:h-[420px] lg:w-[490px] lg:h-[490px] flex items-center justify-center">

            {/* OUTER GLOW */}
            <div className="absolute inset-0 rounded-full border border-primary/30 shadow-[0_0_50px_#06b6d430]"></div>

            {/* ROTATING RING */}
            <div className="absolute inset-3 rounded-full border-[7px] border-primary border-l-transparent border-r-transparent animate-spin [animation-duration:12s]"></div>

            {/* IMAGE BORDER */}
            <div className="relative w-[88%] h-[88%] rounded-full p-2 border-[6px] border-primary shadow-[0_0_35px_#06b6d4,0_0_70px_#06b6d450]">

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
