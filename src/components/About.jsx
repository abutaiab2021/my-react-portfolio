import {
  FaCode,
  FaBolt,
  FaUserCheck,
  FaShieldAlt,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";

import profile from "../assets/official_photo.png";

const About = () => {
  // Feature Cards Data
  const features = [
    {
      icon: <FaCode />,
      number: "01 / DEVELOPMENT",
      title: "Clean & Modular Code",
      description:
        "Writing structured, reusable and maintainable code for scalable software applications.",
      color: "text-cyan-400",
    },
    {
      icon: <FaBolt />,
      number: "02 / PERFORMANCE",
      title: "Database Performance",
      description:
        "Developing efficient Oracle SQL and PL/SQL solutions with optimized database operations.",
      color: "text-emerald-400",
    },
    {
      icon: <FaUserCheck />,
      number: "03 / USABILITY",
      title: "User-Focused Solutions",
      description:
        "Building practical business applications with intuitive interfaces and smooth user experiences.",
      color: "text-blue-400",
    },
    {
      icon: <FaShieldAlt />,
      number: "04 / RELIABILITY",
      title: "Reliable Applications",
      description:
        "Developing dependable enterprise applications with attention to quality, security and reliability.",
      color: "text-purple-400",
    },
  ];

  // Developer Specifications
  const specifications = [
    { label: "Location", value: "Bangladesh" },
    { label: "Experience", value: "8+ Years" },
    { label: "Specialization", value: "Oracle APEX & PL/SQL" },
    { label: "Code Quality", value: "Clean & Maintainable" },
  ];

  return (
    <section
      id="about"
      className="bg-[#070b14] text-white py-20 px-6 md:px-12 lg:px-16"
    >
      {/* SECTION TITLE */}
      <div className="text-center mb-16">
        <p className="text-cyan-400 font-semibold tracking-widest mb-3">
          GET TO KNOW ME
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          About <span className="text-cyan-400">Me</span>
        </h2>

        <div className="w-24 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-5">
          {/* PROFILE CARD */}
          <div className="relative rounded-2xl overflow-hidden border border-cyan-400/20 bg-[#111827] p-3 shadow-xl group">
            <div className="relative h-[420px] md:h-[500px] overflow-hidden rounded-xl">
              <img
                src={profile}
                alt="Abu Taiab - Software Developer"
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent"></div>

              {/* IMAGE INFO */}
              <div className="absolute bottom-3 left-3 right-3 bg-[#0b1119]/95 backdrop-blur-md border border-white/10 rounded-xl p-4 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold">Abu Taiab</h3>

                  <p className="text-cyan-400 text-sm">Software Developer</p>
                </div>

                <span className="text-xs text-emerald-400 border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 rounded-full whitespace-nowrap">
                  8+ Years Exp
                </span>
              </div>
            </div>
          </div>

          {/* DEVELOPER SPECIFICATIONS */}
          <div className="mt-5 bg-[#0d1420] border border-white/10 rounded-2xl p-6">
            <h4 className="text-gray-400 text-xs font-bold tracking-widest mb-5">
              CORE DEVELOPER SPECS
            </h4>

            <div className="space-y-4">
              {specifications.map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between items-center gap-4 border-b border-white/10 pb-3 last:border-none last:pb-0"
                >
                  <span className="text-gray-400 text-sm">{item.label}</span>

                  <span className="text-cyan-400 text-sm font-semibold text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-7">
          {/* INTRODUCTION */}
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-5 leading-snug">
              I build digital solutions that
              <span className="text-cyan-400">
                {" "}
                solve real business problems.
              </span>
            </h2>

            <p className="text-gray-300 leading-7 mb-4">
              I am Abu Taiab, a Software Developer based in Bangladesh with over
              8 years of professional IT experience developing enterprise
              applications, database-driven systems and business solutions.
            </p>

            <p className="text-gray-400 leading-7">
              My expertise includes Oracle APEX, Oracle Database and PL/SQL. I
              have experience in enterprise software development, application
              migration and reporting solutions. Currently, I am expanding my
              expertise in modern frontend technologies including React.js,
              JavaScript and Tailwind CSS.
            </p>
          </div>

          {/* FEATURE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="bg-[#0d1420] border border-white/10 rounded-xl p-5 hover:border-cyan-400/50 hover:-translate-y-1 hover:shadow-[0_0_20px_#22d3ee15] transition duration-300"
              >
                <div className="flex justify-between items-center mb-5">
                  <div
                    className={`text-xl ${feature.color} bg-white/5 p-3 rounded-xl`}
                  >
                    {feature.icon}
                  </div>

                  <span className="text-[10px] text-gray-500 font-bold tracking-wider">
                    {feature.number}
                  </span>
                </div>

                <h3 className="font-bold text-gray-100 mb-2">
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-sm leading-6">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* PROFESSIONAL QUOTE */}
          <div className="mt-5 border border-cyan-400/20 bg-cyan-400/5 rounded-xl p-5">
            <p className="text-gray-300 italic text-sm leading-6">
              "Great software is not just about writing code. It is about
              creating reliable solutions that make a meaningful difference."
            </p>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-4 mt-7">
            <a
              href="#contact"
              className="btn bg-cyan-400 text-slate-950 border-none hover:bg-cyan-300 shadow-[0_0_20px_#22d3ee30]"
            >
              <FaEnvelope />
              Contact Me
            </a>

            <a
              href="https://github.com/abutaiab2021"
              target="_blank"
              rel="noreferrer"
              className="btn bg-[#151c29] text-gray-300 border border-white/10 hover:border-cyan-400 hover:text-cyan-400"
            >
              <FaGithub />
              GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
