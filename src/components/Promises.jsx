import React, { useEffect, useState, memo } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Quote } from "lucide-react";
import { Sparkles, } from "lucide-react";

import img1 from "../assets/images/IMG-20250912-WA0008.jpg";
import img2 from "../assets/images/IMG-20250912-WA0022.jpg";
import img3 from "../assets/images/IMG-20250912-WA0025.jpg";
import img4 from "../assets/images/IMG-20250912-WA0026.jpg";

const images = [img1, img2, img3, img4];

// Left side carousel (smaller size)
const Carousel = memo(({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div
      className="relative w-full h-72 sm:h-80 lg:h-96 overflow-hidden rounded-xl shadow-lg"
      data-aos="fade-right"
    >
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={img}
            alt={`Social Work ${index + 1}`}
            className="w-full h-full object-cover rounded-xl"
          />
          <div className="absolute inset-0 bg-black/30 rounded-xl"></div>
        </div>
      ))}
    </div>
  );
});

// Testimonial style promise card (only text, no author)
const TestimonialCard = memo(({ text }) => (
  <div
    className="relative bg-white/80 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-lg hover:scale-105 transition-all duration-300"
    data-aos="fade-left"
  >
    <Quote className="absolute top-4 left-4 text-green-600 w-6 h-6 opacity-70" />
    <p className="text-gray-800 text-lg italic leading-relaxed pl-10">“{text}”</p>
  </div>
));

// Main promise page
const PromisePage = () => {
  const promises = [
    { text: "हर घर तक शिक्षा और रोजगार के अवसर पहुँचाना।" },
    { text: "गाँव-गाँव तक बेहतर स्वास्थ्य सुविधा उपलब्ध कराना।" },
    { text: "किसानों को तकनीकी और वित्तीय सहयोग प्रदान करना।" },
  ];

  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  return (
    <section
      
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-500"
        data-aos="zoom-in-up"
      data-aos-duration="600"
      >
          वादे (Our Promises)
        </h2>
        <p
      className="mt-2 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-green-400" />
      Strong commitments for a brighter tomorrow ✨
      <Sparkles className="w-5 h-5 text-green-400" />
    </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side carousel */}
          <Carousel images={images} />

          {/* Right side testimonial promises */}
          <div className="space-y-8">
            {promises.map((item, index) => (
              <TestimonialCard key={index} text={item.text} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(PromisePage);
