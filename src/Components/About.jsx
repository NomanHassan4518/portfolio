import { FiArrowUpRight, FiDownload, FiCode } from "react-icons/fi";
import { Link } from "react-scroll";
import resumePDF from "../Assets/Files/Noman Hassan - Junior MERN Stack Developer.pdf";
import { expertise, personalInfo } from "../Data/about";

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-secondary-light px-6 py-24 transition-colors duration-300 dark:bg-[#141414] sm:px-10 lg:px-16 xl:px-24 dark:border-y dark:border-gray-800"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-16 text-center w-full flex flex-col items-center justify-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl xl:text-7xl">
            About{" "}
            <span className="text-primary-dark dark:text-primary-light">
              Me
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-400">
            A passionate developer who enjoys turning creative ideas into
            meaningful digital experiences through modern web technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div className="mb-8">
              <h3 className="mb-5 text-2xl font-bold leading-snug text-gray-900 dark:text-white sm:text-3xl">
                Building Digital Experiences
                <span className="text-primary-dark dark:text-primary-light">
                  {" "}
                  That Make a Difference.
                </span>
              </h3>

              <p className="text-base leading-8 text-gray-600 dark:text-gray-400">
                I&apos;m Noman Hassan, a Junior MERN Stack Developer passionate
                about building modern, responsive web applications that turn
                ideas into functional digital products. Specializing in React
                and full-stack JavaScript, I craft clean, maintainable code
                across dynamic frontends, REST APIs, and database-driven
                solutions to deliver seamless user experiences.
              </p>
            </div>

            <div className="mb-9 rounded-lg border border-black/5 bg-white p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#202020]">
              <h4 className="mb-6 text-lg font-bold text-gray-900 dark:text-white">
                Personal Information
              </h4>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {personalInfo.map((info) => (
                  <div key={info.label} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-dark dark:text-primary-light">
                      {info.icon}
                    </div>

                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-400">
                        {info.label}
                      </p>
                      <p className="break-words text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {info.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={resumePDF}
                download
                className="group flex items-center gap-3 rounded-xl bg-primary px-6 py-3.5 font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#26998C]"
              >
                <FiDownload size={19} />
                Download CV
              </a>

              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-75}
                className="group flex cursor-pointer items-center gap-3 rounded-xl border border-gray-300 bg-white/50 px-6 py-3.5 font-semibold text-gray-800 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary-dark dark:border-white/20 dark:bg-[#202020] dark:text-white dark:hover:border-primary-light dark:hover:text-primary-light"
              >
                Contact Me
                <FiArrowUpRight size={19} />
              </Link>
            </div>
          </div>

          <div className="space-y-7">
            <div className="space-y-4">
              <div className="mb-6">
                <span className="text-xs font-bold tracking-[2px] text-primary-dark dark:text-primary-light">
                  WHAT I DO
                </span>
                <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  My Expertise
                </h3>
              </div>

              {expertise.map((item, index) => (
                <div
                  key={item.title}
                  className="group flex gap-5 rounded-lg border border-black/5 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg dark:border-white/10 dark:bg-[#202020]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-dark transition-all duration-300 group-hover:bg-primary group-hover:text-white dark:text-primary-light">
                    {item.icon}
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-3">
                      <h4 className="text-base font-bold text-gray-900 dark:text-white">
                        {item.title}
                      </h4>
                      <span className="text-xs font-bold text-primary-dark dark:text-primary-light">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="text-sm leading-7 text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
