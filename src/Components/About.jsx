import React from "react";
import photo1 from "../photo1.png";
import cv from "../../src/NomanHassan.pdf";
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaEnvelope,
  FaDownload,
} from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className="py-24 px-5 md:px-10 lg:px-20 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center items-stretch">
          {/* Image Section */}
          <div className="relative">
            <div className="absolute inset-0 bg-[#ffbd39]/10 blur-3xl rounded-full"></div>

            <div className="relative h-full overflow-hidden rounded-xl border border-[#262626]">
              <img
                src={photo1}
                alt="Noman Hassan"
                className="w-full h-[720px] object-top object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-[#ffbd39] uppercase tracking-[4px] font-semibold">
              About Me
            </span>

            <h2 className="text-4xl  font-bold mt-4 mb-6">
              Junior MERN Stack Developer
            </h2>

            <p className="text-gray-400 leading-8 text-lg">
              I'm a passionate Junior MERN Stack Developer with hands-on
              experience building modern web applications using React.js,
              Next.js, Node.js, Express.js, and MongoDB.
            </p>

            {/* Info */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-gray-300">
                <FaMapMarkerAlt size={18} />
                <span>Lahore, Pakistan</span>
              </div>

              <div className="flex items-center gap-3 text-gray-300">
                <FaEnvelope size={18} />
                <span>malikhassanhu55@gmail.com</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              <div className="bg-[#171717] border border-[#262626] rounded px-5 py-2 text-center">
                <h3 className="text-3xl font-bold text-[#ffbd39]">8+</h3>
                <p className="text-gray-400 text-sm mt-2">Projects</p>
              </div>

              <div className="bg-[#171717] border border-[#262626] rounded px-5 py-2 text-center">
                <h3 className="text-3xl font-bold text-[#ffbd39]">1+</h3>
                <p className="text-gray-400 text-sm mt-2">Years Learning</p>
              </div>

              <div className="bg-[#171717] border border-[#262626] rounded px-5 py-2 text-center">
                <h3 className="text-3xl font-bold text-[#ffbd39]">3</h3>
                <p className="text-gray-400 text-sm mt-2">Internships</p>
              </div>
            </div>

            {/* Button */}
            <div className="mt-10">
              <a
                href={cv}
                download
                className="inline-flex items-center gap-2 bg-[#ffbd39] text-black font-semibold px-7 py-4 rounded-full hover:scale-105 transition-all duration-300"
              >
                <FaDownload size={18} />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
