const About = () => {
  return (
    <section
      id="about"
      className="bg-[#0b1119] text-white py-24 px-6 md:px-16 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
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

        {/* ABOUT CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Building Digital Solutions
              <span className="text-cyan-400"> With Passion</span>
            </h3>

            <p className="text-gray-400 leading-8 text-lg mb-6">
              I am a passionate Software Developer with 8 years of professional
              IT experience. My expertise includes Oracle APEX, Oracle Database,
              PL/SQL and enterprise application development.
            </p>

            <p className="text-gray-400 leading-8 text-lg mb-8">
              Throughout my career, I have worked on developing business
              applications, database solutions and software systems. I am
              currently expanding my expertise in modern frontend development
              using React, JavaScript and Tailwind CSS.
            </p>

            <p className="text-gray-400 leading-8 text-lg">
              My goal is to build scalable, efficient and user-friendly software
              solutions and contribute to international software development
              teams.
            </p>
          </div>

          {/* RIGHT SIDE - EXPERIENCE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="border border-cyan-400/30 rounded-xl p-7 bg-[#111b27] hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee33] transition duration-300">
              <h3 className="text-4xl font-bold text-cyan-400 mb-3">8+</h3>
              <p className="text-gray-300 font-semibold">Years Experience</p>
              <p className="text-gray-500 text-sm mt-2">
                Professional IT Development
              </p>
            </div>

            <div className="border border-cyan-400/30 rounded-xl p-7 bg-[#111b27] hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee33] transition duration-300">
              <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                M.Sc CSE
              </h3>
              <p className="text-gray-300 font-semibold">Computer Science</p>
              <p className="text-gray-500 text-sm mt-2">
                Daffodil International University
              </p>
            </div>

            <div className="border border-cyan-400/30 rounded-xl p-7 bg-[#111b27] hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee33] transition duration-300">
              <h3 className="text-2xl font-bold text-cyan-400 mb-3">Oracle</h3>
              <p className="text-gray-300 font-semibold">Database Specialist</p>
              <p className="text-gray-500 text-sm mt-2">APEX | SQL | PL/SQL</p>
            </div>

            <div className="border border-cyan-400/30 rounded-xl p-7 bg-[#111b27] hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee33] transition duration-300">
              <h3 className="text-2xl font-bold text-cyan-400 mb-3">React</h3>
              <p className="text-gray-300 font-semibold">
                Frontend Development
              </p>
              <p className="text-gray-500 text-sm mt-2">
                HTML5 | CSS3 | JavaScript | Tailwind CSS | Daisy UI
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
