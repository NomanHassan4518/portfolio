import React from "react";
import { useInView } from "react-intersection-observer";
import { FiArrowUpRight, FiCode } from "react-icons/fi";

import { projects } from "../Data/projects";

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.08,
  });

  return (
    <section
      id="project"
      className="relative w-full overflow-hidden bg-secondary px-5 py-20 text-[#222222] transition-colors duration-300 dark:bg-black dark:text-white sm:px-10 lg:px-16 xl:px-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full bg-[#34B7A7]/10 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-40 h-80 w-80 rounded-full bg-[#34B7A7]/10 blur-3xl" />

      <div className="relative">
        {/* Section Heading */}
        <div
          className={`relative mb-16 transition-all duration-700 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="relative mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl">
            Featured{" "}
            <span className="text-[#34B7A7] dark:text-[#5DC5B9]">Projects</span>
          </h2>

          <p className="relative mt-5 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
            A selection of projects where I have transformed ideas into
            functional, responsive, and user-focused web applications using
            modern web technologies.
          </p>
        </div>

        {/* Featured Projects */}
        <div ref={ref} className="space-y-8">
          {projects.map((project, index) => (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              key={project.number}
              className="grid grid-cols-1 lg:grid-cols-2 mb-4 group items-stretch"
            >
              <div
                className={`relative w-full min-h-[280px] sm:min-h-[300px] overflow-hidden bg-[#141414] ${
                  index % 2 !== 0
                    ? "lg:order-2 rounded-r-lg lg:rounded-r-lg lg:rounded-l-none"
                    : "rounded-l-lg"
                }`}
              >
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-black/25" />

                <div className="absolute left-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-primary text-sm font-semibold text-white backdrop-blur-md">
                  {project.number}
                </div>
              </div>

              <div
                className={`w-full h-full bg-white dark:bg-[#202020] p-5 ${
                  index % 2 !== 0 ? "lg:order-1 rounded-l-lg" : "rounded-r-lg"
                }`}
              >
                <h3 className="text-2xl font-extrabold leading-tight transition-colors duration-300 group-hover:text-primary sm:text-3xl">
                  {project.name}
                </h3>
                <h4 className="mt-2 text-sm font-semibold text-primary-dark dark:text-primary-light">
                  {project.title}
                </h4>

                <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>

                <hr className="my-5 border-gray-300 dark:border-gray-600" />

                <div className="mb-4 flex items-center gap-2">
                  <FiCode className="text-[#34B7A7]" />

                  <h5 className="text-xs font-bold uppercase tracking-[2px] text-gray-500 dark:text-gray-400">
                    Technologies Used
                  </h5>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-black/5 bg-gray-100 px-2.5 py-1.5 text-[10px] font-medium text-gray-600 dark:border-white/10 dark:bg-[#262626] dark:text-gray-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
                <div className="mt-6 border-t border-black/5 pt-4 dark:border-white/10">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-primary-dark hover:bg-slate-900 dark:hover:bg-white dark:hover:text-black px-4 py-2 rounded transition-all duration-300 hover:gap-3 "
                  >
                    Explore Project
                    <FiArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
