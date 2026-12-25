
import profile from "../assets/profile.webp";

import {
  FaCode,
  FaBolt,
  FaUserCheck,
  FaShieldAlt,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";

const About = () => {
  // Feature Cards Data
  const features = [
    {
      icon: <FaCode />,
      number: "01 / DEVELOPMENT",
      title: "Clean & Modular Code",
      description:
        "Writing structured, reusable and maintainable code for scalable software applications.",
      color: "text-primary",
    },
    {
      icon: <FaBolt />,
      number: "02 / PERFORMANCE",
      title: "Database Performance",
      description:
        "Developing efficient Oracle SQL and PL/SQL solutions with optimized database operations.",
      color: "text-success",
    },
    {
      icon: <FaUserCheck />,
      number: "03 / USABILITY",
      title: "User-Focused Solutions",
      description:
        "Building practical business applications with intuitive interfaces and smooth user experiences.",
      color: "text-info",
    },
    {
      icon: <FaShieldAlt />,
      number: "04 / RELIABILITY",
      title: "Reliable Applications",
      description:
        "Developing dependable enterprise applications with attention to quality, security and reliability.",
      color: "text-secondary",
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
      className="bg-base-100 text-base-content py-20 px-6 md:px-12 lg:px-16 transition-colors duration-300"
    >
      {/* SECTION TITLE */}
      <div className="text-center mb-16">
        <p className="text-primary font-semibold tracking-widest mb-3">
          GET TO KNOW ME
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="w-24 h-1 bg-primary mx-auto mt-5 rounded-full"></div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-5">

          {/* PROFILE CARD */}
          <div className="relative rounded-2xl overflow-hidden border border-base-300 bg-base-200 p-3 shadow-xl group">

            <div className="relative h-[420px] md:h-[500px] overflow-hidden rounded-xl">

              <img
                src={profile}
                alt="Abu Taiab - Software Developer"
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-base-100 via-transparent to-transparent"></div>

              {/* IMAGE INFO */}
              <div className="absolute bottom-3 left-3 right-3 bg-base-100/95 backdrop-blur-md border border-base-300 rounded-xl p-4 flex items-center justify-between gap-2">

                <div>
                  <h3 className="text-lg font-bold text-base-content">
                    Abu Taiab
                  </h3>

                  <p className="text-primary text-sm">
                    Software Developer
                  </p>
                </div>

                <span className="text-xs text-success border border-success/30 bg-success/10 px-3 py-2 rounded-full whitespace-nowrap">
                  8+ Years Exp
                </span>

              </div>
            </div>
          </div>

          {/* DEVELOPER SPECIFICATIONS */}
          <div className="mt-5 bg-base-200 border border-base-300 rounded-2xl p-6">

            <h4 className="text-base-content/60 text-xs font-bold tracking-widest mb-5">
              CORE DEVELOPER SPECS
            </h4>

            <div className="space-y-4">

              {specifications.map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between items-center gap-4 border-b border-base-300 pb-3 last:border-none last:pb-0"
                >
                  <span className="text-base-content/60 text-sm">
                    {item.label}
                  </span>

                  <span className="text-primary text-sm font-semibold text-right">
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

            <h2 className="text-2xl md:text-3xl font-bold mb-5 leading-snug text-base-content">
              I build digital solutions that
              <span className="text-primary">
                {" "}
                solve real business problems.
              </span>
            </h2>

            <p className="text-base-content/80 leading-7 mb-4">
              I am Abu Taiab, a Software Developer based in Bangladesh with over
              8 years of professional IT experience developing enterprise
              applications, database-driven systems and business solutions.
            </p>

            <p className="text-base-content/70 leading-7">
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
                className="bg-base-200 border border-base-300 rounded-xl p-5 hover:border-primary/50 hover:-translate-y-1 hover:shadow-[0_0_20px_#22d3ee15] transition duration-300"
              >

                <div className="flex justify-between items-center mb-5">

                  <div
                    className={`text-xl ${feature.color} bg-base-300 p-3 rounded-xl`}
                  >
                    {feature.icon}
                  </div>

                  <span className="text-[10px] text-base-content/50 font-bold tracking-wider">
                    {feature.number}
                  </span>

                </div>

                <h3 className="font-bold text-base-content mb-2">
                  {feature.title}
                </h3>

                <p className="text-base-content/70 text-sm leading-6">
                  {feature.description}
                </p>

              </div>
            ))}

          </div>

          {/* PROFESSIONAL QUOTE */}
          <div className="mt-5 border border-primary/20 bg-primary/5 rounded-xl p-5">

            <p className="text-base-content/80 italic text-sm leading-6">
              "Great software is not just about writing code. It is about
              creating reliable solutions that make a meaningful difference."
            </p>

          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-4 mt-7">

            <a
              href="#contact"
              className="btn btn-primary"
            >
              <FaEnvelope />
              Contact Me
            </a>

            <a
              href="https://github.com/abutaiab2021"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-primary"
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
