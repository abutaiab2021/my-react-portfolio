import {
  FaDatabase,
  FaCode,
  FaChartBar,
  FaLaptopCode,
  FaFileAlt,
  FaSyncAlt,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    icon: <FaDatabase />,
    title: "Oracle APEX Development",
    description:
      "Building enterprise web applications using Oracle APEX with dynamic pages, interactive reports and business workflows.",
    number: "01",
  },
  {
    icon: <FaCode />,
    title: "PL/SQL Development",
    description:
      "Developing stored procedures, functions, packages, triggers and efficient database business logic.",
    number: "02",
  },
  {
    icon: <FaChartBar />,
    title: "Database Solutions",
    description:
      "Designing database solutions, writing optimized SQL queries and managing Oracle database operations.",
    number: "03",
  },
  {
    icon: <FaFileAlt />,
    title: "Report Development",
    description:
      "Creating professional business reports using Jasper Reports, SQL and Oracle reporting technologies.",
    number: "04",
  },
  {
    icon: <FaLaptopCode />,
    title: "Frontend Development",
    description:
      "Creating responsive and modern user interfaces using HTML, CSS, JavaScript, React and Tailwind CSS.",
    number: "05",
  },
  {
    icon: <FaSyncAlt />,
    title: "Software Migration",
    description:
      "Modernizing legacy applications and migrating enterprise reporting solutions to modern technologies.",
    number: "06",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="bg-[#070b14] text-white py-24 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold tracking-widest mb-3">
            WHAT I OFFER
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-cyan-400">Services</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-7">
            I provide software development and database solutions to help
            businesses build reliable, scalable and efficient digital
            applications.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="group relative bg-[#0d1420] border border-white/10 rounded-2xl p-7 hover:border-cyan-400/60 hover:-translate-y-2 hover:shadow-[0_0_30px_#22d3ee15] transition-all duration-300"
            >
              {/* CARD NUMBER */}
              <div className="flex justify-between items-center mb-7">
                <div className="text-3xl text-cyan-400 bg-cyan-400/10 p-4 rounded-xl group-hover:bg-cyan-400 group-hover:text-black transition duration-300">
                  {service.icon}
                </div>

                <span className="text-gray-600 text-2xl font-bold">
                  {service.number}
                </span>
              </div>

              {/* CARD CONTENT */}
              <h3 className="text-xl font-bold mb-4 group-hover:text-cyan-400 transition duration-300">
                {service.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7 mb-6">
                {service.description}
              </p>

              {/* BOTTOM LINK */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-cyan-400 font-semibold text-sm hover:gap-4 transition-all duration-300"
              >
                Discuss Project
                <FaArrowRight />
              </a>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16 text-center bg-[#0d1420] border border-cyan-400/20 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Have a Project in Mind?
          </h3>

          <p className="text-gray-400 mb-7 max-w-xl mx-auto">
            Let's discuss your project and build something meaningful together.
          </p>

          <a
            href="#contact"
            className="btn bg-cyan-400 text-slate-950 border-none font-bold hover:bg-cyan-300 shadow-[0_0_20px_#22d3ee30]"
          >
            Let's Work Together
            <FaArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
