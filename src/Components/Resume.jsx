import React from "react";
import { FaBriefcase } from "react-icons/fa";

const Resume = () => {
  const experiences = [
    {
      period: "March 2026 – Present",
      title: "Junior MERN Stack Developer",
      company: "SequenX BV · Islamabad",
      description:
        "Develop and maintain full-stack web applications using the MERN stack. Build scalable REST APIs, create responsive and user-friendly interfaces, and collaborate with cross-functional teams to deliver efficient end-to-end solutions.",
    },
    {
      period: "Dec 2025 – Feb 2026",
      title: "MERN Stack Intern",
      company: "Techinn360 · Rawalpindi",
      description:
        "Contributed to the development and maintenance of MERN stack applications. Assisted in building scalable backend APIs, implementing responsive frontend components, and optimizing application performance.",
    },
    {
      period: "Oct 2025 – Nov 2025",
      title: "MERN Stack Intern",
      company: "Coder Matrix · Remote",
      description:
        "Worked on full-stack web applications using MongoDB, Express.js, React, and Node.js. Developed RESTful APIs, enhanced user interfaces, and collaborated on project improvements to ensure efficient and scalable solutions.",
    },
    {
      period: "June 2023 – Sep 2023",
      title: "React JS Intern",
      company: "Ignite Pakistan · Lahore",
      description:
        "Built responsive React.js applications by creating reusable components, integrating APIs, and improving frontend performance. Focused on delivering smooth user experiences and maintaining clean, scalable code.",
    },
  ];

  return (
    <section id="resume" className="py-24 px-5 md:px-10 lg:px-20 bg-[#0f0f0f]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#ffbd39] font-semibold uppercase tracking-[4px]">
            Experience
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Professional Journey
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            My professional experience and internships where I developed
            practical skills, collaborated with teams, and contributed to
            real-world software projects.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-5 top-0 h-full w-[2px] bg-[#2a2a2a]" />

          <div className="space-y-10">
            {experiences.map((item, index) => (
              <div key={index} className="relative pl-16">
                {/* Timeline Dot */}
                <div className="absolute left-0 top-2 w-10 h-10 rounded-full bg-[#ffbd39] flex items-center justify-center">
                  <FaBriefcase size={18} className="text-black" />
                </div>

                {/* Card */}
                <div className="bg-[#171717] border border-[#262626] rounded p-6 hover:border-[#ffbd39]/40 transition-all duration-300">
                  <p className="text-[#ffbd39] font-semibold mb-2">
                    {item.period}
                  </p>

                  <h3 className="text-2xl font-bold mb-1">{item.title}</h3>

                  <p className="text-gray-400 font-medium mb-4">
                    {item.company}
                  </p>

                  <p className="text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
