import React, { useState } from "react";
import { Sparkles, } from "lucide-react";
import img1 from "../assets/images/IMG-20250912-WA0015.jpg";
import img2 from "../assets/images/IMG-20250912-WA0022.jpg";
import img3 from "../assets/images/IMG-20250912-WA0025.jpg";
import img4 from "../assets/images/IMG-20250912-WA0026.jpg";

const images = [img1, img2, img3, img4];



const SocialWork = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  

  return (
    <section className="relative py-20 px-[5%] lg:px-[10%] " id="SocialWork">
      {/* Header */}

      
      <div className="text-center mb-12">

        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-500"
        data-aos="zoom-in-up"
      data-aos-duration="600"
      >
          Social Work Gallery
        </h2>
        <p
      className="mt-2 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-green-400" />
      Highlights of our community initiatives and activities
      <Sparkles className="w-5 h-5 text-green-400" />
    </p>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((img, index) => (
          <div
            key={index}
            className="relative cursor-pointer overflow-hidden rounded-xl shadow-lg group"
            onClick={() => openLightbox(index)}
          >
            <img
              src={img}
              alt={`Social Work ${index + 1}`}
              className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-70 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white text-lg font-semibold">View</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <img
            src={images[lightboxIndex]}
            alt={`Social Work ${lightboxIndex + 1}`}
            className="max-h-full max-w-full rounded-xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};

export default SocialWork;

