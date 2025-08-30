import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube, FaGithub } from "react-icons/fa";

const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-xl font-semibold text-[#b00000]">Sumit Dutt</h2>

        {/* Navigation Links - Responsive */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-[#b00000] text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons - Responsive */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            { icon: <FaTwitter />, link: "https://x.com/Sumit5276" },
            { icon: <FaGithub />, link: "https://github.com/Sumit0055" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/sumit-dutt-464a48263/" },
            { icon: <FaYoutube />, link: "https://www.youtube.com/channel/UCkhfojge4HnU4mel24_pzKw" },
            { icon: <FaFacebook />, link: "https://www.facebook.com/sumit.dutt.146/" },
            { icon: <FaInstagram />, link: "https://www.instagram.com/dutt5276/" },
            
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-[#b00000] transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>
         <p className="text-sm text-gray-400 mt-6">
         <span className="text-lg">Name: </span><span className="text-white">Sumit Dutt,</span><span className="text-lg"> Contact No: </span > <span className="text-white">9643762686,</span> <span className="text-lg"> Email: </span> <span className="text-white">sumitduttdev96@gmail.com</span> 
        </p>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2025 Sumit Dutt. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
// video paused: -2:45:51