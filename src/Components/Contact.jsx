import React from "react";
import { useInView } from "react-intersection-observer";
import { BsFillSignpost2Fill } from "react-icons/bs";
import { IoMdCall } from "react-icons/io";
import { SiMinutemailer } from "react-icons/si";
import { Link } from "react-router-dom";

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true, // Only trigger once when the element enters the viewport
    threshold: 0, // Adjust this threshold as needed
  });

  const contact = [
    {
      icon: <BsFillSignpost2Fill />,
      title: "Location",
      value: "Lahore, Pakistan",
      link: null,
    },
    {
      icon: <IoMdCall />,
      title: "Phone",
      value: "+92 319 5586305",
      link: "tel:+923195586305",
    },
    {
      icon: <SiMinutemailer />,
      title: "Email",
      value: "malikhassanhu55@gmail.com",
      link: "mailto:malikhassanhu55@gmail.com",
    },
  ];

  return (
    <section id="contact" className="py-24 px-5 md:px-10 lg:px-20 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#ffbd39] uppercase tracking-[4px] font-semibold">
            Get In Touch
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">Contact Me</h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-8">
            I'm currently available for Junior MERN Stack Development, freelance
            projects, and full-time opportunities. Feel free to reach out.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {contact.map((item, index) => (
            <div
              key={index}
              className="bg-[#111] border border-[#262626] rounded-2xl p-8 text-center hover:border-[#ffbd39] transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-[#ffbd39]/10 flex items-center justify-center text-[#ffbd39] text-3xl mb-6">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>

              {item.link ? (
                <a
                  href={item.link}
                  className="text-gray-400 hover:text-[#ffbd39] transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-gray-400">{item.value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
