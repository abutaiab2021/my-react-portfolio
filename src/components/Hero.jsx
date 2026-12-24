import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaFacebook,
  FaWhatsapp,
  FaDownload,
} from "react-icons/fa";
import profile from "../../public/profile.webp";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-[85vh] bg-[#0b1119] flex items-center px-6 md:px-16 lg:px-24 py-16"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-cyan-400 font-semibold tracking-widest mb-4">
            HELLO, I'M
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-5 text-slate-100">
            Hi, I'm Abu Taiab
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-cyan-400 mb-6">
            Software Developer
          </h2>

          <p className="text-gray-400 text-lg leading-8 mb-8">
            I am a software developer with 8 years of professional IT
            experience. I specialize in Oracle APEX, Oracle Database and PL/SQL.
            Currently expanding my skills in modern frontend development with
            React.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 flex-wrap">
            <a
              href="#projects"
              className="btn bg-cyan-400 text-slate-950 border-none font-bold hover:bg-cyan-300 hover:shadow-[0_0_25px_#22d3ee] transition"
            >
              VIEW PROJECTS
            </a>

            <a
              href="../../public/resume.pdf"
              download
              className="btn btn-outline border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
            >
              DOWNLOAD CV <FaDownload size={20} />
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-8">
            <p className="text-gray-400 text-sm font-semibold tracking-wider mb-5">
              CONNECT WITH ME
            </p>

            <div className="flex flex-wrap items-center gap-5">
              {/* GitHub */}
              <a
                href="https://github.com/abutaiab2021"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-2 text-cyan-400 hover:text-white hover:-translate-y-1 transition duration-300"
              >
                <FaGithub size={32} />
                <span className="text-sm font-medium">GitHub</span>
              </a>

              {/* Facebook */}
              <a
                href="YOUR_FACEBOOK_URL"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-2 text-cyan-400 hover:text-white hover:-translate-y-1 transition duration-300"
              >
                <FaFacebook size={32} />
                <span className="text-sm font-medium">Facebook</span>
              </a>

              {/* LinkedIn */}
              <a
                href="YOUR_LINKEDIN_URL"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-2 text-cyan-400 hover:text-white hover:-translate-y-1 transition duration-300"
              >
                <FaLinkedin size={32} />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>

              {/* Email */}
              <a
                href="mailto:YOUR_EMAIL@gmail.com"
                className="flex flex-col items-center gap-2 text-cyan-400 hover:text-white hover:-translate-y-1 transition duration-300"
              >
                <FaEnvelope size={32} />
                <span className="text-sm font-medium">Email</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/YOUR_PHONE_NUMBER"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-2 text-cyan-400 hover:text-white hover:-translate-y-1 transition duration-300"
              >
                <FaWhatsapp size={32} />
                <span className="text-sm font-medium">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT PROFILE IMAGE */}
        <div className="flex justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full border-4 border-cyan-400 p-2 shadow-[0_0_35px_#22d3ee] hover:shadow-[0_0_55px_#22d3ee] transition duration-500">
            <img
              src={profile}
              alt="Abu Taiab - Software Developer"
              className="w-full h-full object-cover object-top rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
