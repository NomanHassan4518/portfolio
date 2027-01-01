import React, { useState, useRef, useEffect } from "react";
import { languages } from "../Data/navigation";
import { useTranslation } from "react-i18next";
import { FiChevronDown, FiCheck } from "react-icons/fi";

const LanguageSwitcher = ({ mobile = false }) => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language) ||
    languages.find((lang) => lang.code === i18n.language.split("-")[0]) ||
    languages[0];

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <div
      ref={dropdownRef}
      className={`relative ${mobile ? "w-full" : "inline-block"}`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={t("language.select")}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`
          group flex items-center justify-between gap-3
          rounded border border-black/10
          bg-white dark:bg-primary-dark px-3.5 py-2.5
          text-sm font-semibold text-gray-700
          shadow-sm backdrop-blur-md
          transition-all duration-300
          hover:border-[#34B7A7]/50
          hover:bg-white hover:text-[#34B7A7]
          dark:border-white/10 
          dark:text-gray-200 dark:hover:bg-primary
          ${mobile ? "w-full px-4 py-3.5" : ""}
          ${isOpen ? "border-[#34B7A7]/50 text-[#34B7A7]" : ""}
        `}
      >
        <span className="flex items-center gap-2.5">
          <img
            src={`https://flagcdn.com/w40/${currentLanguage.countryCode.toLowerCase()}.png`}
            alt=""
            className="h-3.5 w-5 rounded-[2px] object-cover shadow-sm"
          />

          <span>{currentLanguage.native}</span>
        </span>

        <FiChevronDown
          size={16}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180 text-[#34B7A7]" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={t("language.available")}
          className={`
            absolute z-[100] mt-2 min-w-[190px]
            overflow-hidden rounded
            border border-black/10
            bg-white/95 p-2
            shadow-xl shadow-black/10
            backdrop-blur-xl
            dark:border-white/10
            dark:bg-secondary-dark
            animate-in fade-in slide-in-from-top-2 duration-200
            ${mobile ? "left-0 right-0 w-full" : "-right-4"}
          `}
        >
          <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-[1.5px] text-gray-400">
            {t("language.select")}
          </p>

          {languages.map((lang) => {
            const isActive = currentLanguage.code === lang.code;

            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => handleLanguageChange(lang.code)}
                className={`
                  mt-1 flex w-full items-center justify-between
                  rounded px-3 py-3
                  text-sm transition-all duration-200
                  ${
                    isActive
                      ? "bg-[#34B7A7]/10 text-[#34B7A7]"
                      : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10"
                  }
                `}
              >
                <span className="flex items-center gap-3">
                  <img
                    src={`https://flagcdn.com/w40/${lang.countryCode.toLowerCase()}.png`}
                    alt=""
                    className="h-3.5 w-5 rounded-[2px] object-cover shadow-sm"
                  />

                  <span className="flex flex-col items-start">
                    <span className="font-bold text-sm mb-1">{lang.native}</span>
                    <span className="text-xs font-semibold text-gray-400">
                      {lang.label}
                    </span>
                  </span>
                </span>

                {isActive && <FiCheck size={17} className="text-[#34B7A7]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
