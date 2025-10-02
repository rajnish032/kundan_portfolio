import React, { useEffect } from "react";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({ once: true, duration: 1000 });
  }, []);

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          {/* Logo & Vision */}
          <div data-aos="fade-up">
            <h2 className="text-2xl font-bold text-green-400">Singheshwar Assembly</h2>
            <p className="mt-3 text-gray-400 text-sm leading-relaxed">
              Empowering Communities, Building a Stronger Tomorrow.  
              Together, we strive for development, unity, and progress.  
            </p>
          </div>

          {/* Quick Links */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#Hero" className="hover:text-green-400 transition">Home</a></li>
              <li><a href="#About" className="hover:text-green-400 transition">About</a></li>
              <li><a href="#Promises" className="hover:text-green-400 transition">Promises</a></li>
              <li><a href="#SocialWork" className="hover:text-green-400 transition">Social Work</a></li>
              <li><a href="#Contact" className="hover:text-green-400 transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div data-aos="fade-up" data-aos-delay="400">
            <h3 className="text-xl font-semibold text-white mb-4">Contact Info</h3>
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="w-5 h-5 text-green-400" />
              <span>Singheshwar, Bihar, India</span>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <Phone className="w-5 h-5 text-green-400" />
              <span>+91 9876543210</span>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <Mail className="w-5 h-5 text-green-400" />
              <span>info@singheshwarmla.com</span>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#" className="text-gray-400 hover:text-green-400 transition transform hover:scale-110">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition transform hover:scale-110">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition transform hover:scale-110">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Singheshwar Assembly. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
