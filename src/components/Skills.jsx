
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
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Toad",
      "IReports",
      "Oracle Forms",
      "Oracle Report",
      "Jasper Reports",
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-base-100 text-base-content py-24 px-6 md:px-16 lg:px-24 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <div className="text-center mb-16">

          <p className="text-primary font-semibold tracking-widest mb-3">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-base-content">
            Professional{" "}
            <span className="text-primary">Skills</span>
          </h2>

          <div className="w-24 h-1 bg-primary mx-auto mt-5 rounded-full"></div>

          <p className="text-base-content/70 mt-6 max-w-2xl mx-auto leading-7">
            Technologies and tools I use to build enterprise applications,
            database solutions and modern web interfaces.
          </p>

        </div>

        {/* SKILLS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-base-200 border border-base-300 rounded-xl p-6 hover:border-primary hover:-translate-y-2 hover:shadow-[0_0_25px_#22d3ee33] transition duration-300"
            >

              <h3 className="text-xl font-bold text-primary mb-4">
                {category.title}
              </h3>

              <p className="text-base-content/70 text-sm leading-6 mb-6">
                {category.description}
              </p>

              {/* SKILL TAGS */}
              <div className="flex flex-wrap gap-2">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-base-content bg-base-300 border border-base-300 px-3 py-2 rounded-lg hover:bg-primary hover:text-primary-content hover:border-primary transition duration-300 cursor-default"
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
