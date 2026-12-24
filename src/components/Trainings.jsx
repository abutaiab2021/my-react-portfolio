
import React from "react";
import { FaGraduationCap, FaCode, FaDatabase } from "react-icons/fa";

const trainings = [
    {
        id: 1,
        title: "Web Development",
        institute: "Programming Hero",
        year: "2021",
        duration: "6 Months",
        topics: ["HTML", "CSS", "JavaScript", "Web Development"],
        icon: <FaCode />,
    },
    {
        id: 2,
        title: "Oracle APEX 24.2",
        institute: "Itpoka Limited",
        year: "2025",
        duration: "6 Months",
        topics: ["Software Development", "Jasper Report"],
        icon: <FaDatabase />,
    },
    {
        id: 3,
        title: "Oracle Software Development",
        institute: "Confidence Software Ltd.",
        year: "2017",
        duration: "6 Months",
        topics: ["Forms & Reports Builder"],
        icon: <FaGraduationCap />,
    },
];

const Training = () => {
    return (
        <section
            id="trainings"
            className="bg-[#071426] text-white py-20 px-5 md:px-10"
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Heading */}
                <div className="text-center mb-14">
                    <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-3">
                        Learning & Development
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold">
                        My <span className="text-cyan-400">Training</span>
                    </h2>

                    <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
                </div>

                {/* Training Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {trainings.map((training) => (
                        <div
                            key={training.id}
                            className="bg-[#0d2038] border border-cyan-400/20
              rounded-xl p-6 hover:border-cyan-400
              hover:-translate-y-2 transition duration-300"
                        >
                            <div className="flex items-center gap-4 mb-5">
                                <div className="text-cyan-400 text-2xl bg-cyan-400/10 p-4 rounded-lg">
                                    {training.icon}
                                </div>

                                <h3 className="text-xl font-bold">
                                    {training.title}
                                </h3>
                            </div>

                            <div className="space-y-2 text-gray-300">
                                <p>
                                    <span className="text-cyan-400 font-semibold">
                                        Institute:
                                    </span>{" "}
                                    {training.institute}
                                </p>

                                <p>
                                    <span className="text-cyan-400 font-semibold">
                                        Year:
                                    </span>{" "}
                                    {training.year}
                                </p>

                                <p>
                                    <span className="text-cyan-400 font-semibold">
                                        Duration:
                                    </span>{" "}
                                    {training.duration}
                                </p>
                            </div>

                            <div className="mt-5">
                                <h4 className="text-white font-semibold mb-3">
                                    Topics Covered:
                                </h4>

                                <div className="flex flex-wrap gap-2">
                                    {training.topics.map((topic, index) => (
                                        <span
                                            key={index}
                                            className="text-xs bg-cyan-400/10 text-cyan-300
                      border border-cyan-400/20 px-3 py-2 rounded-full"
                                        >
                                            {topic}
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

export default Training;
