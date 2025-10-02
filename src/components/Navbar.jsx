// import React, { useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import { Menu, X } from 'lucide-react';

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const location = useLocation();

//   const navLinks = [
//     { name: 'Home', href: '/' },
//     { name: 'About', href: '/workshopprogramme' },
//     { name: 'Courses', href: '/organiser' },
//     { name: 'Contact Us', href: '/workshopinfo' },
//   ];

//   const isActive = (href) => location.pathname === href;

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-center items-center h-16">
//           {/* Desktop Links */}
//           <div className="hidden md:flex space-x-8">
//             {navLinks.map((link) => (
//               <a
//                 key={link.href}
//                 href={link.href}
//                 className={`text-gray-700 font-medium px-2 pb-1 ${
//                   isActive(link.href) ? 'border-b-2 border-blue-600 text-blue-600' : 'hover:text-blue-600'
//                 }`}
//               >
//                 {link.name}
//               </a>
//             ))}
//           </div>

//           {/* Mobile Hamburger */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-gray-700 focus:outline-none"
//             >
//               {isOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isOpen && (
//           <div className="md:hidden flex flex-col space-y-4 py-4">
//             {navLinks.map((link) => (
//               <a
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setIsOpen(false)}
//                 className={`text-gray-700 font-medium ${
//                   isActive(link.href) ? 'border-b-2 border-blue-600 text-blue-600' : 'hover:text-blue-600'
//                 }`}
//               >
//                 {link.name}
//               </a>
//             ))}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "Hero", label: "Home" },
    { id: "About", label: "About Us" },
    { id: "Promises", label: "Promises" },
    { id: "SocialWork", label: "Social Work" },
    { id: "Contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-gray-900/80 backdrop-blur-lg shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-green-400 cursor-pointer">
          Singheshwar MLA
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.id}
                smooth={true}
                duration={600}
                offset={-70}
                spy={true}
                onSetActive={() => setActiveLink(link.id)}
                className={`cursor-pointer transition text-gray-300 hover:text-white ${
                  activeLink === link.id
                    ? "bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent font-semibold"
                    : ""
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-300 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900/95 px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              to={link.id}
              smooth={true}
              duration={600}
              offset={-70}
              spy={true}
              onSetActive={() => setActiveLink(link.id)}
              className={`block cursor-pointer transition ${
                activeLink === link.id
                  ? "bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent font-semibold"
                  : "text-gray-300 hover:text-white"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;