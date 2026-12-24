import {
    FaBuilding,
    FaDatabase,
    FaServer,
    FaCode,
    FaNetworkWired,
    FaLaptopCode,
    FaBriefcase,
} from "react-icons/fa";

const experiences = [
    {
        id: 1,
        company: "Global Insurance PLC",
        shortName: "GI",
        position: "Manager Software (IT)",
        duration: "2024 – Present",
        experience: "3 Years Running",
        current: true,
        icon: <FaDatabase />,
        responsibilities: [
            "Perform database data and file backup, log file maintenance, and application session monitoring.",
            "Monitor and resolve data concurrency and application performance issues.",
            "Perform DUODK client search and related data analysis.",
            "Analyze SQL queries and troubleshoot Oracle Forms & Reports-related issues.",
            "Support CIIS software migration and modernization using Oracle APEX across Fire, Marine Cargo, Marine Hull, Motor, and Miscellaneous insurance modules.",
            "Migrate WebLogic/Oracle Reports to JasperReports for improved reporting and application compatibility.",
        ],
        technologies: ["Oracle APEX", "Oracle Database", "PL/SQL", "JasperReports"],
    },
    {
        id: 2,
        company: "Paramount Insurance PLC",
        shortName: "PI",
        position: "Deputy Manager Software (IT)",
        duration: "2022 – 2024",
        experience: "2 Years",
        current: false,
        icon: <FaServer />,
        responsibilities: [
            "Provide technical support and maintenance for ERP applications, databases, and enterprise IT systems.",
            "Troubleshoot software, database, hardware, and network-related issues to ensure smooth business operations.",
            "Support end users and maintain Windows, Windows Server, PCs, laptops, printers, scanners, CCTV, attendance devices, and other IT equipment.",
            "Deploy, configure, and maintain LAN, WAN, wireless networks, routers, and related networking infrastructure.",
            "Perform day-to-day IT operations, system maintenance, troubleshooting, and other technical responsibilities assigned by management.",
        ],
        technologies: ["ERP", "Oracle Database", "Windows Server", "Networking"],
    },
    {
        id: 3,
        company: "Confidence Software Limited",
        shortName: "CS",
        position: "Assistant Programmer",
        duration: "2018 – 2022",
        experience: "5 Years",
        current: false,
        icon: <FaCode />,
        responsibilities: [
            "Provide technical support and maintenance for ERP applications, databases, and enterprise IT systems.",
            "Troubleshoot software, database, hardware, and network-related issues to ensure smooth business operations.",
            "Support end users and maintain Windows, Windows Server, PCs, laptops, printers, scanners, CCTV, attendance devices, and other IT equipment.",
            "Deploy, configure, and maintain LAN, WAN, wireless networks, routers, and related networking infrastructure.",
            "Perform day-to-day IT operations, system maintenance, troubleshooting, and other technical responsibilities assigned by management.",
        ],
        technologies: ["Software Development", "Database", "ERP", "IT Support"],
    },

    {
        id: 4,
        company: "Walletmix",
        shortName: "WM",
        position: "Junior Web Developer",
        duration: "June 2017 – December 2017",
        experience: "6 Months",
        current: false,
        internship: true,
        icon: <FaCode />,
        responsibilities: [
            "Designed and developed frontend web pages using HTML and CSS.",
            "Built responsive website layouts using Bootstrap.",
            "Worked on frontend design, page structure, and styling.",
            "Gained practical experience in web development and responsive UI design.",
        ],
        technologies: ["HTML", "CSS", "Bootstrap"],
    },

];

const Experiences = () => {
    return (
        <section
            id="experiences"
            className="bg-[#030b17] text-white py-24 px-6 md:px-12 lg:px-20"
        >
            <div className="max-w-7xl mx-auto">

                {/* SECTION HEADER */}
                <div className="text-center mb-16">
                    <p className="text-cyan-400 font-semibold tracking-[4px] mb-3">
                        MY CAREER JOURNEY
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        Professional{" "}
                        <span className="text-cyan-400">Experience</span>
                    </h2>

                    <p className="text-gray-400 max-w-2xl mx-auto mt-5 leading-7">
                        My professional journey, responsibilities, and technical
                        contributions across different organizations.
                    </p>

                    <div className="w-24 h-1 bg-cyan-400 mx-auto mt-5 rounded-full" />
                </div>

                {/* EXPERIENCE CARDS */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {experiences.map((exp) => (
                        <div
                            key={exp.id}
                            className="group relative bg-[#0d1420] border border-white/10
              rounded-2xl p-6 md:p-8
              hover:border-cyan-400/60
              hover:-translate-y-2
              hover:shadow-[0_0_30px_#22d3ee20]
              transition-all duration-500"
                        >
                            {/* TOP CONTENT */}
                            <div className="flex items-start gap-4 mb-6">

                                {/* COMPANY LOGO STYLE */}
                                <div className="w-16 h-16 shrink-0 rounded-xl
                  bg-cyan-400/10 border border-cyan-400/30
                  flex flex-col items-center justify-center
                  text-cyan-400 group-hover:bg-cyan-400
                  group-hover:text-black transition duration-300"
                                >
                                    <span className="text-xl font-extrabold">
                                        {exp.shortName}
                                    </span>
                                </div>

                                {/* COMPANY INFO */}
                                <div className="flex-1">
                                    <div className="flex flex-wrap items-center gap-2 mb-2">
                                        <h3 className="text-xl font-bold group-hover:text-cyan-400 transition">
                                            {exp.company}
                                        </h3>

                                        {exp.current && (
                                            <span className="text-xs bg-green-400/10 text-green-400
                        border border-green-400/30 px-3 py-1 rounded-full">
                                                Current
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-cyan-400 font-semibold">
                                        {exp.position}
                                    </p>

                                    <div className="flex flex-wrap gap-3 text-sm text-gray-400 mt-2">
                                        <span>{exp.duration}</span>
                                        <span>•</span>
                                        <span>{exp.experience}</span>
                                    </div>
                                </div>
                            </div>

                            {/* DIVIDER */}
                            <div className="h-px bg-gradient-to-r from-cyan-400/50 to-transparent mb-6" />

                            {/* RESPONSIBILITIES */}
                            <div className="mb-6">
                                <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                                    <FaBriefcase className="text-cyan-400" />
                                    Key Responsibilities
                                </h4>

                                <ul className="space-y-3">
                                    {exp.responsibilities.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex gap-3 text-sm text-gray-300 leading-6"
                                        >
                                            <span className="text-cyan-400 mt-1">▹</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* TECHNOLOGIES */}
                            <div>
                                <h4 className="text-sm font-bold text-gray-300 mb-3">
                                    Technologies & Skills
                                </h4>

                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs text-cyan-300 bg-cyan-400/10
                      border border-cyan-400/20 px-3 py-2 rounded-full"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Experiences;
