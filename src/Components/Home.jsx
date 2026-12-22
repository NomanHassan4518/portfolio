import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import myImage from "../Assets/Images/photo1.png";

const Home = () => {
  return (
    <section
      id="home"
      className="bg-secondary dark:bg-black px-8 min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-12 py-10 lg:-mt-6  transition-colors duration-300"
    >
      <div className="flex flex-col items-start justify-center">
        <span className="text-sm font-semibold tracking-[3px] text-primary-dark dark:text-primary-light mb-5">
          MERN STACK DEVELOPMENT / FRONTEND / BACKEND
        </span>

        <h1 className="text-4xl xl:text-5xl 2xl:text-7xl font-bold leading-[1.15] tracking-tight text-gray-900 dark:text-white">
          Hi, I'm
          <span className="text-primary-dark dark:text-primary-light">
            {" "}
            Noman Hassan.
          </span>
          <br />
          I build modern
          <br />
          web experiences.
        </h1>

        <p className="text-base 2xl:text-lg text-[#555555] leading-relaxed mt-7 max-w-xl dark:text-gray-300">
          I'm a passionate Junior MERN Stack Developer focused on building
          responsive, user-friendly, and dynamic web applications. I turn ideas
          into functional digital solutions using modern frontend and backend
          technologies.
        </p>

        <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-9">
          <a
            href="https://www.linkedin.com/in/noman-hassan-36a983270/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 md:px-6 px-2 py-3.5 rounded-xl bg-primary dark:bg-primary-dark text-white font-semibold shadow-md shadow-[#34B7A7]/20 hover:bg-[#26998C] hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            <FaLinkedinIn size={20} />
            <span>LinkedIn</span>
            <FiArrowUpRight
              size={18}
              className="opacity-70 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>

          <a
            href="https://github.com/NomanHassan4518"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 md:px-6 px-2 py-3.5 rounded-xl border border-[#222222]/20 bg-white/50 dark:bg-white text-[#222222] font-semibold hover:bg-[#222222] dark:hover:bg-secondary-dark hover:text-white hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            <FaGithub size={20} />
            <span>GitHub</span>
            <FiArrowUpRight
              size={18}
              className="opacity-60 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <div
          className="relative min-w-0 mb-4 h-[clamp(22rem,92vw,31rem)] md:mb-0 md:h-[clamp(30rem,62vw,38rem)] md:pb-6 md:pr-6 lg:mb-[clamp(0.75rem,1vw,1rem)] lg:h-[clamp(36rem,45vw,48rem)] lg:pb-[clamp(1rem,2vw,2rem)]"
          data-motion="fade"
          style={{ "--motion-delay": "120ms" }}
        >
          <svg
            className="pointer-events-none absolute inset-0 z-0 size-full overflow-hidden opacity-0 md:opacity-100"
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <clipPath
                id="nova-responsive-photo-blob"
                clipPathUnits="objectBoundingBox"
              >
                <path d="M .22 .08 C .38 .02 .64 0 .84 .05 C .98 .09 1.02 .2 .98 .38 C .96 .52 .86 .58 .74 .66 C .62 .74 .57 .9 .43 .97 C .29 1.04 .15 .93 .1 .78 C .05 .62 .02 .48 .1 .34 C .14 .26 .16 .16 .22 .08 Z" />
              </clipPath>
            </defs>
          </svg>

          <figure className="relative z-10 grid h-full min-w-0 place-items-center overflow-hidden [clip-path:url(#nova-responsive-photo-blob)] md:grid-rows-[minmax(0,1fr)] md:[&>picture]:block md:[&>picture]:h-full md:[&>picture]:min-h-0 md:[&>picture]:w-full md:[&>picture>img]:w-full border border-black/10 bg-primary dark:bg-primary-dark shadow-lg shadow-black/5 md:shadow-none">
            <picture>
              <source
                srcSet={myImage}
                sizes="(max-width: 900px) 100vw, 900px"
                type="image/avif"
              />

              <img
                src={myImage}
                alt="Developer working at a laptop"
                className="block h-full min-h-0 w-full object-cover object-center md:object-[center_35%] lg:object-cover"
                loading="eager"
                decoding="async"
                fetchPriority="auto"
                width="900"
                height="1125"
                sizes="(max-width: 900px) 100vw, 900px"
              />
            </picture>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Home;
