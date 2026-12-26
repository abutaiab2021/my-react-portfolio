
import { useState } from "react";
import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin,
    FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, email, subject, message } = formData;

        const mailtoLink = `mailto:your-email@example.com?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
        )}`;

        window.location.href = mailtoLink;
    };

    const contactInfo = [
        {
            icon: <FaEnvelope />,
            title: "Email",
            value: "abutaiabcse95@gmail.com",
            link: "mailto:your-email@example.com",
        },
        {
            icon: <FaPhoneAlt />,
            title: "Phone",
            value: "+880 16860-87468",
            link: "tel:+8801XXXXXXXXX",
        },
        {
            icon: <FaMapMarkerAlt />,
            title: "Location",
            value: "Bangladesh",
            link: null,
        },
    ];

    return (
        <section
            id="contact"
            className="bg-base-100 text-base-content py-24 px-6 md:px-10 lg:px-16"
        >
            <div className="max-w-7xl mx-auto">

                {/* SECTION HEADER */}
                <div className="text-center mb-16">
                    <p className="text-primary font-semibold tracking-[4px] mb-3">
                        GET IN TOUCH
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        Let's Work <span className="text-primary">Together</span>
                    </h2>

                    <p className="text-base-content/70 max-w-2xl mx-auto mt-5 leading-7">
                        Have a project in mind or want to discuss an opportunity?
                        Feel free to contact me. I'd love to hear from you.
                    </p>

                    <div className="w-24 h-1 bg-primary mx-auto mt-5 rounded-full" />
                </div>

                {/* CONTACT CONTENT */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* LEFT SIDE - CONTACT INFORMATION */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4">
                            Let's Talk
                        </h3>

                        <p className="text-base-content/70 leading-7 mb-8">
                            I'm always interested in hearing about new projects,
                            creative ideas, and opportunities to be part of your vision.
                        </p>

                        {/* CONTACT INFORMATION CARDS */}
                        <div className="space-y-5">
                            {contactInfo.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-5 p-5
                  bg-base-200 border border-base-300
                  rounded-xl hover:border-primary/60
                  transition duration-300"
                                >
                                    <div className="text-primary text-xl bg-primary/10 p-4 rounded-lg">
                                        {item.icon}
                                    </div>

                                    <div>
                                        <h4 className="font-semibold mb-1">
                                            {item.title}
                                        </h4>

                                        {item.link ? (
                                            <a
                                                href={item.link}
                                                className="text-base-content/70 text-sm hover:text-primary transition"
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-base-content/70 text-sm">
                                                {item.value}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* SOCIAL LINKS */}
                        <div className="mt-9">
                            <h4 className="font-bold mb-4">
                                Follow Me
                            </h4>

                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub"
                                    className="btn btn-circle btn-outline btn-primary"
                                >
                                    <FaGithub size={20} />
                                </a>

                                <a
                                    href="https://www.linkedin.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                    className="btn btn-circle btn-outline btn-primary"
                                >
                                    <FaLinkedin size={20} />
                                </a>

                                <a
                                    href="mailto:your-email@example.com"
                                    aria-label="Email"
                                    className="btn btn-circle btn-outline btn-primary"
                                >
                                    <FaEnvelope size={20} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE - CONTACT FORM */}
                    <div className="bg-base-200 border border-base-300 rounded-2xl p-6 md:p-8">
                        <h3 className="text-2xl font-bold mb-2">
                            Send Me a Message
                        </h3>

                        <p className="text-base-content/70 text-sm mb-7">
                            Fill out the form below and I'll get back to you.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* NAME */}
                            <div>
                                <label className="label font-semibold mb-1">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="input input-bordered w-full bg-base-100"
                                />
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label className="label font-semibold mb-1">
                                    Your Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="input input-bordered w-full bg-base-100"
                                />
                            </div>

                            {/* SUBJECT */}
                            <div>
                                <label className="label font-semibold mb-1">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Enter message subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="input input-bordered w-full bg-base-100"
                                />
                            </div>

                            {/* MESSAGE */}
                            <div>
                                <label className="label font-semibold mb-1">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    rows="5"
                                    placeholder="Write your message..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="textarea textarea-bordered w-full bg-base-100"
                                />
                            </div>

                            {/* SUBMIT BUTTON */}
                            <button
                                type="submit"
                                className="btn btn-primary w-full"
                            >
                                Send Message
                                <FaPaperPlane />
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
