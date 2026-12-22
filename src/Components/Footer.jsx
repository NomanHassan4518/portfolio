import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiCode,
  FiHeart,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#project" },
    { name: "Contact", link: "#contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      link: "https://github.com/NomanHassan4518",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn />,
      link: "https://www.linkedin.com/in/noman-hassan-36a983270/",
    },
    {
      name: "Email",
      icon: <FiMail />,
      link: "mailto:malikhassanhu55@gmail.com",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-secondary text-gray-900 transition-colors duration-300 dark:border-white/10 dark:bg-black dark:text-white">
      <div className="relative px-5 sm:px-10 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <Link to="#home" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-xl font-extrabold text-white shadow-lg shadow-primary/20">
                NH
              </span>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  Noman Hassan
                  <span className="text-primary">.</span>
                </h2>

                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[2px] text-gray-500 dark:text-gray-400">
                  Junior MERN Stack Developer
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-600 dark:text-gray-400">
              Building modern, responsive, and scalable web applications with a
              passion for clean code, great user experiences, and innovative
              solutions.
            </p>

            <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>

              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Open to Opportunities
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[2px]">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.link}
                    className="group inline-flex items-center gap-2 text-sm text-gray-600 transition-all duration-300 hover:translate-x-1 hover:text-primary-dark dark:text-gray-400 dark:hover:text-primary-light"
                  >
                    <span className="h-1 w-1 rounded-full bg-primary opacity-0 transition-opacity group-hover:opacity-100" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[2px]">
              Let's Connect
            </h3>

            <p className="mb-6 max-w-xs text-sm leading-7 text-gray-600 dark:text-gray-400">
              Have a project or opportunity in mind? Feel free to reach out. I'd
              love to hear from you.
            </p>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-lg bg-primary-dark px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:gap-5 hover:bg-primary dark:bg-primary dark:text-gray-950 dark:hover:bg-primary-light"
            >
              Get In Touch
              <FiArrowUpRight size={16} />
            </a>

            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel={
                    social.name === "Email" ? undefined : "noopener noreferrer"
                  }
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-lg text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white dark:hover:border-white/10 dark:bg-[#202020] dark:text-gray-300 dark:hover:border-primary dark:hover:bg-primary dark:hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 border-t border-gray-500 py-7 dark:border-white/10 sm:flex-row">
          <p className="text-center text-xs text-gray-500 dark:text-gray-400 sm:text-left">
            © {currentYear}{" "}
            <span className="font-semibold text-gray-800 dark:text-gray-200">
              Noman Hassan
            </span>
            . All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            Built with
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              React.js
            </span>
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="group flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-700 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white dark:border-white/10 dark:bg-[#202020] dark:text-gray-300 dark:hover:border-primary dark:hover:bg-primary dark:hover:text-white"
          >
            <FiArrowUp
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
