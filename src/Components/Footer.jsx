import React from "react";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import { IoMdCall } from "react-icons/io";
import { FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-scroll";

const Footer = () => {
  const navLinks = [
    "home",
    "about",
    "resume",
    "project",
    "contact",
  ];

  return (
    <footer className="bg-[#0d0d0d] border-t border-[#262626]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
          {/* About */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Noman <span className="text-[#ffbd39]">Hassan</span>
            </h2>

            <p className="text-gray-400 leading-8">
              MERN Stack Developer passionate about building modern,
              scalable, and user-friendly web applications using React,
              Next.js, Node.js, Express.js, and MongoDB.
            </p>

            <div className="flex items-center gap-4 mt-8">
              <a
                href="https://github.com/NomanHassan4518"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full border border-[#262626] flex items-center justify-center hover:border-[#ffbd39] hover:text-[#ffbd39] transition-all"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/noman-hassan-36a983270/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full border border-[#262626] flex items-center justify-center hover:border-[#ffbd39] hover:text-[#ffbd39] transition-all"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:mx-auto">
            <h2 className="text-2xl font-bold mb-6">
              Quick Links
            </h2>

            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link}>
                  <Link
                    to={link}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    className="flex items-center gap-2 text-gray-400 hover:text-[#ffbd39] cursor-pointer transition-all"
                  >
                    <MdOutlineArrowRightAlt className="text-xl" />
                    <span className="capitalize">{link}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-2xl font-bold mb-6">
              Contact Info
            </h2>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <IoLocation className="text-[#ffbd39] text-xl mt-1" />
                <span className="text-gray-400">
                  Lahore, Pakistan
                </span>
              </div>

              <a
                href="tel:+923195586305"
                className="flex items-start gap-4 text-gray-400 hover:text-[#ffbd39] transition-all"
              >
                <IoMdCall className="text-[#ffbd39] text-xl mt-1" />
                <span>+92 319 5586305</span>
              </a>

              <a
                href="mailto:malikhassanhu55@gmail.com"
                className="flex items-start gap-4 text-gray-400 hover:text-[#ffbd39] transition-all break-all"
              >
                <FiMail className="text-[#ffbd39] text-xl mt-1" />
                <span>
                  malikhassanhu55
                  @gmail.com
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#262626] mt-16 py-8 text-center">
          <p className="text-gray-500">
            © {new Date().getFullYear()} Noman Hassan. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;