const skillCategories = [
  {
    title: "Backend & Database",
    description: "Enterprise application and database development.",
    skills: [
      "Oracle Database",
      "MongoDB",
      "SQL",
      "PL/SQL",
      "Oracle APEX",
    ],
  },
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
  },
  {
    title: "CSS Frameworks",
    description: "Modern and responsive UI development.",
    skills: ["Tailwind CSS", "DaisyUI", "Bootstrap"],
  },
  {
    title: "Development Tools",
    description: "Tools used in daily development workflows.",
    skills: ["Git",
      "GitHub",
      "VS Code",
      "Toad",
      "IReports",
      "Oracle Forms",
      "Oracle Report",
      "Jasper Reports",],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[#0b1119] text-white py-24 px-6 md:px-16 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold tracking-widest mb-3">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Professional <span className="text-cyan-400">Skills</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-7">
            Technologies and tools I use to build enterprise applications,
            database solutions and modern web interfaces.
          </p>
        </div>

        {/* SKILLS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-[#111b27] border border-cyan-400/20 rounded-xl p-6 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_25px_#22d3ee33] transition duration-300"
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-4">
                {category.title}
              </h3>

              <p className="text-gray-400 text-sm leading-6 mb-6">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-gray-200 bg-[#1c2a38] border border-cyan-400/20 px-3 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
