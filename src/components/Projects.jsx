
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import insurance from "../assets/insurance.png";
import enterprise from "../assets/enterprise.png";
import family from "../assets/family.png";
import payoo from "../assets/payoo.png";
import job from "../assets/job.png";
import english from "../assets/english.png";

const projects = [
  {
    id: 1,
    title: "Insurance Management System",
    category: "Enterprise Application",
    description:
      "Enterprise insurance applications developed using Oracle APEX, Oracle Database and PL/SQL.",
    image: insurance,
    technologies: ["Oracle APEX", "PL/SQL", "Oracle DB"],
    live: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Enterprise Reporting System",
    category: "Reporting Solution",
    description:
      "Developed and migrated enterprise reporting solutions using JasperReports.",
    image: enterprise,
    technologies: ["Oracle SQL", "JasperReports", "PL/SQL"],
    live: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Family Money Management",
    category: "Personal Project",
    description:
      "A personal finance application for managing income and expenses.",
    image: family,
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    live: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Payoo Web Application",
    category: "Frontend Project",
    description:
      "An interactive payment dashboard built for frontend development practice.",
    image: payoo,
    technologies: ["HTML", "JavaScript", "Tailwind CSS"],
    live: "#",
    github: "#",
  },
  {
    id: 5,
    title: "Job Tracker Software",
    category: "Web Application",
    description:
      "A job tracking application to manage job applications, monitor application status and organize career opportunities.",
    image: job,
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    live: "#",
    github: "#",
  },
  {
    id: 6,
    title: "English Janala",
    category: "Educational Web Application",
    description:
      "An interactive English learning platform designed to help learners improve vocabulary and language skills.",
    image: english,
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    live: "#",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-base-100 text-base-content py-24 px-6 md:px-10 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-[4px] mb-3">
            MY RECENT WORK
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-primary">Projects</span>
          </h2>

          <p className="text-base-content/70 mt-5 max-w-2xl mx-auto leading-7">
            Explore some of my professional and personal projects that showcase
            my development skills and experience.
          </p>

          <div className="w-24 h-1 bg-primary mx-auto mt-5 rounded-full"></div>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-base-200 border border-base-300
              rounded-2xl overflow-hidden
              hover:border-primary/60
              hover:-translate-y-2
              hover:shadow-[0_0_30px_#22d3ee20]
              transition-all duration-500"
            >
              {/* PROJECT IMAGE */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover
                  group-hover:scale-110 transition duration-700"
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t
                  from-base-100/80 via-transparent to-transparent"
                ></div>

                {/* PROJECT CATEGORY */}
                {/* 
                <span
                  className="absolute top-4 left-4
                  bg-primary text-primary-content text-xs font-bold
                  px-3 py-2 rounded-full"
                >
                  {project.category}
                </span>
                */}
              </div>

              {/* PROJECT DETAILS */}
              <div className="p-6">
                <h3
                  className="text-xl font-bold mb-3
                  group-hover:text-primary transition"
                >
                  {project.title}
                </h3>

                <p className="text-base-content/70 text-sm leading-7 mb-5">
                  {project.description}
                </p>

                {/* TECHNOLOGY BADGES */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-primary text-xs font-medium
                      bg-primary/10 border border-primary/20
                      px-3 py-2 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 flex-wrap">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-outline btn-primary"
                  >
                    <FaGithub />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
