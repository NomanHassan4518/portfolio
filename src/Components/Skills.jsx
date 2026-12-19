import React from "react";
import { useInView } from "react-intersection-observer";

const skillsData = [
  { name: "React.js", level: "90%" },
  { name: "Node.js & Express", level: "85%" },
  { name: "MongoDB", level: "85%" },
  { name: "JavaScript (ES6+)", level: "90%" },
  { name: "HTML5 & CSS3", level: "100%" },
  { name: "Redux / Context API", level: "90%" },
];

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0 });

  return (
    <section id="skills" className="relative w-full py-24 lg:px-16">
      <div className="container relative">
        <div ref={ref} className={`item ${inView ? "reveal" : ""}`}>
          <div className="flex flex-col items-center justify-center w-full">
            <p className="uppercase text-[7vw] font-[900] absolute top-0 z-[-1] text-[#ffffff1a]">
              Skills
            </p>
            <p className="text-[55px] font-bold mb-5">My Skills</p>
            <p className="text-[#8e8e8e] w-full text-center text-lg mt-7">
              Building full-stack applications using the MERN stack with
              dynamic, responsive, and scalable solutions.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 grid-cols-1 w-full gap-5">
            {skillsData.map((skill, idx) => (
              <div key={idx} className="relative mx-4">
                <h1 className="font-semibold mb-3 text-2xl">{skill.name}</h1>
                <div className="w-full bg-[#1a1a1a] h-3 rounded-lg">
                  <div
                    className="h-3 bg-[#ffbd39] relative rounded-lg mt-4 overflow-visible"
                    style={{ width: skill.level }}
                  >
                    <span className="absolute top-[-45px] right-0 text-2xl font-semibold">
                      {skill.level}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
