// import React, { useState, useEffect } from "react";
// import img1 from "../assets/images/IMG-20250912-WA0021.jpg";
// import img2 from "../assets/images/IMG-20250912-WA0022.jpg";
// import img3 from "../assets/images/IMG-20250912-WA0023.jpg";
// import img4 from "../assets/images/IMG-20250912-WA0024.jpg";

// const images = [img1, img2, img3, img4];

// const Hero = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
//     }, 4000); // Change image every 4 seconds
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="relative h-screen w-full overflow-hidden">
//       {images.map((img, index) => (
//         <div
//           key={index}
//           className={`absolute inset-0 transition-opacity duration-1000 ${
//             index === currentIndex ? "opacity-100" : "opacity-0"
//           }`}
//           style={{ backgroundImage: `url(${img})`, backgroundSize: "cover", backgroundPosition: "center" }}
//         >
//           <div className="h-full w-full bg-opacity-50 flex flex-col items-center justify-center text-center px-4">
//         <h1 className="text-green-400 text-5xl md:text-6xl font-bold animate-fadeIn">
//           सिंघेश्वर विधानसभा <br /> (Singheshwar Assembly)
//         </h1>
//         <p className="text-white text-lg md:text-2xl mt-4 max-w-3xl">
//           Empowering Communities, Building a Stronger Tomorrow
//         </p>
//       </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Hero;


import React, { useState, useEffect } from "react";
import { Sparkles, } from "lucide-react";
import img2 from "../assets/images/singeshwar.jpg";
import img1 from "../assets/images/IMG-20250912-WA0022.jpg";

import img3 from "../assets/images/IMG-20250912-WA0006.jpg";
import img4 from "../assets/images/IMG-20250912-WA0009.jpg";

const images = [img1, img2, img3, img4];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Change image every 4s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>

          {/* Content */}
          <div className="relative h-full w-full flex flex-col items-center justify-center text-center px-4">
            

            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-500"
        data-aos="zoom-in-up"
      data-aos-duration="600"
      >
         सिंघेश्वर विधानसभा <br /> (Singheshwar Assembly)
        </h1>
        <p
      className="mt-2 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-green-400" />
      Empowering Communities, Building a Stronger Tomorrow 
      <Sparkles className="w-5 h-5 text-green-400" />
    </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex gap-4 animate-fadeIn">
              <button className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-full shadow-lg transition">
                Know More
              </button>
              <button className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-medium rounded-full shadow-lg transition">
                Connect
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <span
            key={i}
            className={`h-3 w-3 rounded-full transition-all ${
              currentIndex === i ? "bg-green-400 scale-110" : "bg-gray-400/60"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Hero;
