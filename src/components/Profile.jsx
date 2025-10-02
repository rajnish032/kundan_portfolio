


import React, { useEffect, memo, useMemo } from "react";
import { Users, Award, Building, ArrowUpRight, Sparkles, FileText } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import mlaPic from "../assets/images/IMG-20250912-WA0009.jpg";

// Header Component
const Header = memo(() => (
  <div className="text-center lg:mb-8 mb-2 px-[5%]">
    <h2
      className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-500"
      data-aos="zoom-in-up"
      data-aos-duration="600"
    >
      About Our MLA
    </h2>
    <p
      className="mt-2 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-green-400" />
      Leadership, Service, and Development
      <Sparkles className="w-5 h-5 text-green-400" />
    </p>
  </div>
));

// Profile Image Component
const ProfileImage = memo(() => (
  <div className="flex justify-center items-center sm:p-12">
    <div
      className="relative group"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      {/* Glowing gradient behind */}
      <div className="absolute -inset-6 opacity-25 z-0 hidden sm:block">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-blue-500 to-green-400 rounded-full blur-2xl animate-spin-slower" />
      </div>

      <div className="relative">
        <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-[0_0_40px_rgba(34,197,94,0.3)] transition-all duration-700 group-hover:scale-105">
          <img
            src={mlaPic}
            alt="MLA"
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
          />
        </div>
      </div>
    </div>
  </div>
));

// Stat Card Component
const StatCard = memo(({ icon: Icon, color, value, label, description, animation }) => (
  <div data-aos={animation} data-aos-duration="1300" className="relative group">
    <div className="relative z-10 bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl h-full flex flex-col justify-between">
      <div className={`absolute -z-10 inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>

      <div className="flex items-center justify-between mb-4">
        <div className="w-16 h-16 rounded-full flex items-center justify-center bg-green-500/10">
          <Icon className="w-8 h-8 text-green-400" />
        </div>
        <span className="text-4xl font-bold text-green-300">{value}</span>
      </div>

      <p className="text-sm uppercase tracking-wider text-gray-300 mb-1">
        {label}
      </p>
      <div className="flex items-center justify-between text-gray-400 text-xs">
        {description}
        <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-green-300" />
      </div>
    </div>
  </div>
));

// Main AboutMLA Component
const AboutMLA = () => {
  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  // Replace stats with MLA-specific values
  const statsData = useMemo(() => [
    {
      icon: Users,
      color: "from-green-500 to-blue-400",
      value: "10+",
      label: "Years of Service",
      description: "Dedicated to people-first governance",
      animation: "fade-right",
    },
    {
      icon: Award,
      color: "from-blue-400 to-green-500",
      value: "50+",
      label: "Community Projects",
      description: "Development & welfare initiatives",
      animation: "fade-up",
    },
    {
      icon: Building,
      color: "from-green-400 to-blue-500",
      value: "100+",
      label: "Promises Delivered",
      description: "Infrastructure, education, healthcare",
      animation: "fade-left",
    },
  ], []);

  return (
    <div className="h-auto pb-[10%] text-white overflow-hidden px-[5%] lg:px-[10%] mt-10" id="About">
      <Header />

      <div className="w-full mx-auto pt-8 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left side - Text */}
          <div className="space-y-6 text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-400"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              Singheshwar Vidhan Sabha MLA
            </h2>

            <p
              className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed text-justify"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              Our MLA has been committed to transforming lives through
              development, transparency, and inclusivity. With a vision of
              <span className="italic text-green-400"> "Empowering Communities, Building a Stronger Tomorrow"</span>,
              every initiative focuses on education, healthcare, infrastructure,
              and social welfare.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col lg:flex-row items-center gap-4 w-full">
              <a href="/mla-profile.pdf" className="w-full lg:w-auto">
                <button className="w-full lg:w-auto px-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 text-white font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
                  <FileText className="w-5 h-5" /> Download Profile
                </button>
              </a>
            </div>
          </div>

          {/* Right side - Profile */}
          <ProfileImage />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {statsData.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes spin-slower {
          to { transform: rotate(360deg); }
        }
        .animate-spin-slower {
          animation: spin-slower 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default memo(AboutMLA);
