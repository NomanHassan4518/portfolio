import React from "react";
import { useInView } from "react-intersection-observer";
import texiUp from "../TexiUp.png";
import AITripPlanner from "../AITripPlanner.png";
import AmaraCollection from "../AmaraCollection.png";
import thebooksplatform from "../thebooksplatform.png";
import weatherapp from "../weatherApp.jpg";
import businex from "../businex.jpg";
import zoki from "../zooki.jpg";

const projects = [
  {
    img: AmaraCollection,
    name: "Amara Collection",
    title: "Multi-Tenant E-commerce Platform",
    url: "https://amaracollection.store/",
    tech: ["Express.js", "Node.js", "Next.js", "Zustand", "MUI"],
  },
  {
    img: AITripPlanner,
    name: "AI Trip Planner",
    title: "Final Year Project",
    url: "https://ai-trip-planner-alpha-seven.vercel.app/",
    tech: ["Express.js", "Node.js", "React.js", "Gemini API", "Tailwind CSS"],
  },

  {
    img: thebooksplatform,
    name: "The Books Platform",
    title: "MERN Stack Project",
    url: "https://booksplatform-shpg.vercel.app/",
    tech: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
  },
  {
    img: weatherapp,
    name: "ClearSky",
    title: "Weather Application",
    url: "https://weatherapp-neon-pi.vercel.app/",
    tech: ["React", "OpenWeather API", "Tailwind CSS"],
  },
  {
    img: texiUp,
    name: "TaxiUp",
    title: "Commitment to Work",
    url: "https://taxi-up.vercel.app/",
    tech: ["React", "Tailwind CSS"],
  },
  {
    img: zoki,
    name: "Zooki Product",
    title: "Make Your Marketing Real",
    url: "https://zooki-product.vercel.app/",
    tech: ["React", "Bootstrap"],
  },
  {
    img: businex,
    name: "Businex",
    title: "Providing the Best Business Solutions",
    url: "https://businex-ten.vercel.app/",
    tech: ["React", "JavaScript", "Bootstrap"],
  },
];

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="project"
      className="relative px-6 lg:px-16 py-24 bg-[#0b0b0b] overflow-hidden"
    >
      <div className="container relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="relative flex flex-col items-center text-center mb-20">
          <span className="relative text-xs font-bold tracking-[0.25em] text-[#ffbd39] uppercase mb-3">
            Selected Work
          </span>
          <h2 className="relative text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-5">
            Our Projects
          </h2>
          <div className="w-12 h-[2px] bg-[#ffbd39] mb-6 rounded-full"></div>
          <p className="relative max-w-2xl text-zinc-400 text-sm md:text-base leading-relaxed">
            A curated set of builds that shows how we turn complex ideas into
            polished, highly optimized digital products.
          </p>
        </div>

        {/* Grid Layout */}
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {projects.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between overflow-hidden rounded border border-zinc-800 bg-zinc-900/30 "
              style={{ transitionDelay: inView ? `${index * 100}ms` : "0ms" }}
            >
              <div>
                {/* Image Container */}
                <div className="relative h-48 w-full overflow-hidden bg-zinc-950">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-full w-full object-fill opacity-85 transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div
                    className={`absolute inset-0 ${
                      item.name === "AI Trip Planner"
                        ? ""
                        : "bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent"
                    }`}
                  />
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 block mb-1">
                    {item.title}
                  </span>

                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-[#ffbd39] transition-colors duration-300">
                      {item.name}
                    </h3>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-zinc-400 transition-all duration-300 group-hover:border-[#ffbd39] group-hover:text-[#ffbd39] group-hover:translate-x-1 group-hover:-translate-y-1">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tech Stack Tags Footer */}
              <div className="flex flex-wrap gap-1.5 px-6 pb-6 pt-2">
                {item.tech.map((techName, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-zinc-800/40 border border-zinc-800 text-zinc-400 transition-colors duration-300 group-hover:border-zinc-700 group-hover:text-zinc-300"
                  >
                    {techName}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
