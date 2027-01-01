import { FaBriefcase, FaBuilding } from "react-icons/fa";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import { experiences } from "../Data/resume";
import { useTranslation } from "react-i18next";

const Resume = () => {
  const { t } = useTranslation();
  return (
    <section
      id="resume"
      className="relative overflow-hidden bg-secondary px-6 py-24 transition-colors duration-300 dark:bg-black sm:px-10 lg:px-16 xl:px-24"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-primary-dark dark:text-primary-light  sm:text-5xl xl:text-6xl">
            {t("resume.title")}{" "}
            <span className="text-gray-900 dark:text-white">
              {t("resume.titleHighlight")}
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-400">
            {t("resume.subtitle")}
          </p>
        </div>

        <div className="relative">
          <div className="absolute bottom-8 left-[19px] top-5 w-[2px] bg-gradient-to-b from-primary via-primary/40 to-transparent sm:left-[27px]" />

          <div className="space-y-9">
            {experiences.map((item, index) => (
              <div key={item.company} className="group relative pl-14 sm:pl-20">
                <div
                  className={`absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-secondary transition-all duration-300 group-hover:scale-110 dark:border-black sm:h-14 sm:w-14 ${
                    item.current
                      ? "bg-primary text-white shadow-lg shadow-primary/30"
                      : "bg-[#D8D8D8] text-gray-700 group-hover:bg-primary group-hover:text-white dark:bg-[#333333] dark:text-gray-300"
                  }`}
                >
                  <FaBriefcase size={18} />
                </div>

                <div
                  className={`relative overflow-hidden rounded-lg border bg-white/80 p-5 shadow-sm transition-all duration-300 hover:shadow-xl dark:bg-[#202020] sm:p-7 `}
                >
                  <div
                    className={`absolute left-0 top-0 h-full w-[3px] ${
                      item.current
                        ? "bg-primary"
                        : "bg-transparent group-hover:bg-primary"
                    }`}
                  />

                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary-dark dark:text-primary-light sm:text-sm">
                      <FiCalendar size={15} />
                     {t(`resume.experiences.${item.key}.period`)}
                    </div>

                    {item.current && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary-dark dark:text-primary-light">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                        {t("resume.currentPosition")}
                      </span>
                    )}
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-primary-dark dark:text-white dark:group-hover:text-primary-light sm:text-2xl">
                   {t(`resume.experiences.${item.key}.title`)}
                  </h3>

                  <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                      <FaBuilding className="text-primary-dark dark:text-primary-light" />
                   {t(`resume.experiences.${item.key}.company`)}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <FiMapPin className="text-primary-dark dark:text-primary-light" />
                      {t(`resume.experiences.${item.key}.location`)}
                    </div>
                  </div>

                  <div className="mb-5 h-px bg-gray-200 dark:bg-white/10" />

                  <p className="text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
                    {t(`resume.experiences.${item.key}.description`)}
                  </p>

                  <span className="absolute bottom-4 right-5 text-4xl font-black text-gray-100 dark:text-white/[0.04]">
                    0{index + 1}
                  </span>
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
