import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import { coreSkills, categories, techStackBadges } from "../Data/skills";
import { useTranslation } from "react-i18next";


const Skills = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("all");

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const filteredSkills =
    activeCategory === "all"
      ? coreSkills
      : coreSkills.filter((skill) => skill.categoryKey === activeCategory);

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-secondary-light px-5 py-20 text-[#222222] transition-colors duration-300 dark:bg-[#141414] dark:text-white sm:px-10 lg:px-16 xl:px-24 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#34B7A7]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-24 h-80 w-80 rounded-full bg-[#34B7A7]/10 blur-3xl" />

      <div className="relative" ref={ref}>
        <div
          className={`relative mb-12 text-center transition-all duration-700 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {/* <p className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[16vw] font-black uppercase leading-none tracking-wider text-black/[0.035] dark:text-white/[0.035] sm:text-[110px]">
            Skills
          </p> */}

          <h2 className="relative mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl">
            {t("skills.title")}{" "}
            <span className="text-[#34B7A7] dark:text-[#5DC5B9]">{t("skills.highlight")}</span>{" "}
            {t("skills.subtitle")}
          </h2>

          <p className="relative mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-400 sm:text-lg">
            {t("skills.description")}
          </p>
        </div>

        <div
          className={`mb-12 flex flex-wrap items-center justify-center gap-2.5 transition-all delay-150 duration-700 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-[#34B7A7] text-white shadow-md shadow-[#34B7A7]/25"
                    : "border border-black/10 bg-white/80 text-gray-700 hover:border-[#34B7A7]/40 hover:text-[#34B7A7] dark:border-white/10 dark:bg-[#1B1B1B] dark:text-gray-300 dark:hover:border-[#5DC5B9]/40 dark:hover:text-[#5DC5B9]"
                }`}
              >
                {t(`skills.categories.${category}`)}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, idx) => (
            <div
              key={skill.name}
              style={{ transitionDelay: `${idx * 80}ms` }}
              className={`group relative flex flex-col justify-between rounded-lg border border-black/5 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#34B7A7]/10 dark:border-white/10 dark:bg-[#1B1B1B] dark:hover:border-[#5DC5B9]/50 ${
                inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#34B7A7]/10 text-2xl text-[#34B7A7] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#34B7A7] group-hover:text-white dark:text-[#5DC5B9]">
                    {skill.icon}
                  </div>

                  <span className="rounded-full bg-[#E9E8E6]/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:bg-white/5 dark:text-gray-400">
                    {t(`skills.categories.${skill.categoryKey}`)}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#222222] transition-colors group-hover:text-[#34B7A7] dark:text-white dark:group-hover:text-[#5DC5B9]">
                  {t(`skills.skills.${skill.key}.name`, { defaultValue: skill.name })}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {t(`skills.skills.${skill.key}.description`, { defaultValue: skill.description })}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-black/5 pt-4 dark:border-white/10">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#F5F4F3] px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-[#252525] dark:text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-10 rounded-lg border border-black/5 bg-white p-8 shadow-sm transition-all delay-300 duration-700 dark:border-white/10 dark:bg-[#1B1B1B] sm:p-10 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-8 text-center">
            <h3 className="text-lg font-bold uppercase tracking-widest text-gray-800 dark:text-gray-200">
              {t("skills.techStack.title")}
            </h3>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {t("skills.techStack.description")}
            </p>
          </div>

          <div className="md:flex md:flex-wrap grid grid-cols-2 justify-center gap-3">
            {techStackBadges.map((tech, idx) => (
              <div
                key={tech.name}
                style={{ transitionDelay: `${idx * 40}ms` }}
                className="group flex items-center gap-2.5 rounded-xl border border-black/5 bg-[#F5F4F3] px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#34B7A7]/40 hover:bg-[#34B7A7]/10 dark:border-white/10 dark:bg-[#252525] dark:hover:border-[#34B7A7]/40 dark:hover:bg-[#34B7A7]/10"
              >
                <span className="md:text-xl transition-transform duration-300 group-hover:scale-110">
                  {tech.icon}
                </span>

                <span className="md:text-sm text-xs font-semibold text-gray-700 dark:text-gray-300">
                  {t(`skills.techStack.items.${tech.key}`, { defaultValue: tech.name })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
