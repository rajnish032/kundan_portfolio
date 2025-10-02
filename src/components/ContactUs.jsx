import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Sparkles, } from "lucide-react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    AOS.init({ once: true, duration: 1000 });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      className="relative py-20 px-[5%] lg:px-[10%] "
      id="Contact"
    >
      {/* Header */}
      <div className="text-center mb-16" data-aos="fade-up">
        <h2
      className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-500"
      data-aos="zoom-in-up"
      data-aos-duration="600"
    >
          Contact Us
        </h2>
        <p
      className="mt-2 text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-green-400" />
      We'd love to hear from you. Reach out for any queries or collaboration.
      <Sparkles className="w-5 h-5 text-green-400" />
    </p>
        
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-green-100 rounded-2xl shadow-2xl p-8 space-y-6 transform transition-all hover:scale-[1.02] hover:shadow-3xl duration-500"
          data-aos="fade-right"
        >
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div
          className="space-y-8 p-6 rounded-2xl bg-green-100 shadow-2xl transform transition-all hover:scale-[1.02] duration-500"
          data-aos="fade-left"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Get in Touch
          </h3>

          <div className="flex items-center gap-4">
            <MapPin className="w-6 h-6 text-green-500" />
            <span className="text-gray-700">Singheshwar, Bihar, India</span>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="w-6 h-6 text-green-500" />
            <span className="text-gray-700">+91 9876543210</span>
          </div>

          <div className="flex items-center gap-4">
            <Mail className="w-6 h-6 text-green-500" />
            <span className="text-gray-700">info@singheshwarmla.com</span>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mt-6">
            <a
              href="#"
              className="text-green-600 hover:text-green-700 font-semibold transition-all transform hover:scale-110"
            >
              Facebook
            </a>
            <a
              href="#"
              className="text-green-600 hover:text-green-700 font-semibold transition-all transform hover:scale-110"
            >
              Twitter
            </a>
            <a
              href="#"
              className="text-green-600 hover:text-green-700 font-semibold transition-all transform hover:scale-110"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;

