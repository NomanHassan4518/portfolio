import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Drawer } from "antd";
import { FiSun, FiMoon } from "react-icons/fi";
import logoLight from "../Assets/Images/logo-light.png";
import logoDark from "../Assets/Images/logo-dark.png";
import { navItem } from "../Data/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

const ThemeToggle = ({ isDark, setIsDark, mobile = false }) => {
  const { t } = useTranslation();

  return (
    <div
      className={`
      flex items-center gap-1 rounded-full
        border border-gray-200/80
        bg-white/80 p-1
        shadow-sm backdrop-blur-md
        dark:border-white/10 dark:bg-[#292929]
        ${mobile ? "w-full justify-between" : ""}
      `}
    >
      <button
        onClick={() => setIsDark(false)}
        aria-label={t("theme.switchLight")}
        title={t("theme.switchLight")}
        className={`
          flex items-center justify-center gap-2
          rounded-full transition-all duration-300
          ${mobile ? "flex-1 py-3" : "h-10 w-11"}
          ${
            !isDark
              ? "bg-primary text-white shadow-md shadow-[#34B7A7]/20"
              : "text-gray-500 hover:bg-gray-100 hover:text-[#34B7A7] dark:text-gray-400 dark:hover:bg-white/10"
          }
        `}
      >
        <FiSun size={18} />
        {mobile && (
          <span className="text-sm font-semibold">{t("theme.light")}</span>
        )}
      </button>

      <button
        onClick={() => setIsDark(true)}
        aria-label={t("theme.switchDark")}
        title={t("theme.switchDark")}
        className={`
          flex items-center justify-center gap-2
          rounded-full transition-all duration-300
          ${mobile ? "flex-1 py-3" : "h-10 w-11"}
          ${
            isDark
              ? "bg-primary text-white shadow-md shadow-[#34B7A7]/20"
              : "text-gray-500 hover:bg-gray-100 hover:text-primary dark:text-gray-400 dark:hover:bg-white/10"
          }
        `}
      >
        <FiMoon size={18} />
        {mobile && (
          <span className="text-sm font-semibold">{t("theme.dark")}</span>
        )}
      </button>
    </div>
  );
};

const Navbar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme === "light";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", isDark ? "#111111" : "#e9e8e6");
    }
  }, [isDark]);

  const drawerOpen = () => {
    setIsOpen(true);
  };

  const drawerClose = () => {
    setIsOpen(false);
  };

  const navLinkClass = `
      relative py-2 font-medium lg:text-[15px] xl:text-[16px] 2xl:text-[20px]
      text-gray-700 dark:text-gray-200 transition-all duration-300
      hover:!text-primary-light dark:hover:!text-primary-dark
      after:absolute after:bottom-0 after:left-0
      after:!h-[3px] after:w-full
      after:origin-left after:scale-x-0
      after:bg-primary-light after:hover:bg-primary-dark
      after:transition-transform after:duration-300
      hover:after:scale-x-100
      cursor-pointer
   `;

  return (
    <header
      className="
         sticky top-0 left-0 z-50 w-full
         h-[76px] bg-secondary dark:bg-black transition-all duration-300
         border-b dark:border-gray-600 border-gray-300
         shadow-lg dark:shadow-white/5"
    >
      <div
        className="
            mx-auto flex h-full
            items-center justify-between
            px-5 sm:px-8
         "
      >
        <div>
          <Link
            to="home"
            smooth={true}
            duration={500}
            offset={-75}
            className="cursor-pointer"
          >
            <img
              src={isDark ? logoDark : logoLight}
              alt={t("navbar.logoAlt")}
              className="w-24"
            />
          </Link>
        </div>

        <div className="hidden lg:block">
          <nav>
            <ul className="flex items-center gap-9 xl:gap-12">
              {navItem.map((item) => (
                <li key={item.url}>
                  <Link
                    to={item.url}
                    spy={true}
                    smooth={true}
                    offset={-75}
                    duration={500}
                    onSetActive={() => setActiveSection(item.url)}
                    className={`
          ${navLinkClass}
          ${activeSection === item.url ? "!text-primary after:scale-x-100" : ""}
        `}
                  >
                    {t(`navItems.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-4 ml-4">
          <LanguageSwitcher />

          <div className="hidden lg:block">
            <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
          </div>
        </div>

        <div className="block lg:hidden">
          <button
            onClick={drawerOpen}
            aria-label={t("navbar.openMenu")}
            className="
                     flex h-11 w-11 items-center
                     justify-center rounded-xl
                     border border-black/10
                     bg-white/60 text-[#222222]
                     dark:border-white/10 dark:bg-white/10 dark:text-white
                     transition-all duration-300
                     hover:bg-primary-light hover:border-primary-light hover:shadow-lg
                     hover:text-white
                  "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="18"
              viewBox="0 0 25.567 18"
              fill="currentColor"
            >
              <rect width="12.749" height="2.499" rx="1.25" />
              <rect y="7.75" width="25.567" height="2.499" rx="1.25" />
              <rect y="15.501" width="17.972" height="2.499" rx="1.25" />
            </svg>
          </button>
        </div>

        <Drawer
          title={
            <div className="flex items-center ml-12">
              <img
                src={isDark ? logoDark : logoLight}
                alt={t("navbar.logoAlt")}
                className="w-24"
              />
            </div>
          }
          placement="right"
          open={isOpen}
          onClose={drawerClose}
          width={320}
          closable={true}
          styles={{
            header: {
              backgroundColor: isDark ? "#1B1B1B" : "#E9E8E6",
              borderBottom: isDark
                ? "1px solid rgba(255,255,255,0.08)"
                : "1px solid rgba(0,0,0,0.06)",
              padding: "18px 24px",
              minHeight: "76px",
            },
            body: {
              backgroundColor: isDark ? "#1B1B1B" : "#E9E8E6",
              padding: "28px 20px",
            },
          }}
          className="drawer"
        >
          <div className="flex h-full flex-col">
            <div className="mb-8 px-2">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#34B7A7]">
                {t("drawer.welcome")}
              </p>

              <h3 className="mt-2 text-xl font-bold text-[#222222] dark:text-white">
                {t("drawer.title")}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {t("drawer.description")}
              </p>

              <div className="mt-4 h-[3px] w-12 rounded-full bg-primary" />
            </div>

            <nav>
              <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
                {t("drawer.menu")}
              </p>

              <ul className="space-y-2">
                {navItem.map((item, index) => (
                  <li key={item.url}>
                    <Link
                      activeClass="active"
                      to={item.url}
                      spy={true}
                      smooth={true}
                      offset={-75}
                      duration={500}
                      onClick={drawerClose}
                      className={`
                           group flex items-center justify-between
                           rounded-xl border border-transparent
                           px-4 py-3.5
                           text-[15px] font-semibold text-gray-700 dark:text-gray-200
                           transition-all duration-300
                           hover:border-[#34B7A7]/20
                           hover:bg-white/80 dark:hover:bg-white/10
                           hover:text-[#34B7A7]
                           cursor-pointer
                        `}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-gray-400 transition-colors group-hover:text-[#34B7A7]">
                          0{index + 1}
                        </span>
                        <span>{t(`navItems.${item.key}`)}</span>
                      </div>

                      <span className="text-gray-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#34B7A7]">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-black/10 pt-6 mt-2 dark:border-white/10 pb-10">
              <p className="mb-3 px-2 text-[11px] font-bold uppercase tracking-[2px] text-gray-400">
                {t("drawer.appearance")}
              </p>

              <ThemeToggle
                isDark={isDark}
                setIsDark={setIsDark}
                mobile={true}
              />
            </div>
          </div>
        </Drawer>
      </div>
    </header>
  );
};

export default Navbar;
