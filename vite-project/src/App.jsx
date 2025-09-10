import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaBrain,
  FaHeart,
  FaHandsHelping,
  FaTimes,
  FaBars,
  FaWhatsapp,
  FaQuoteLeft,
} from "react-icons/fa";

function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  const toggleFaq = (index) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  return (
    <div className="font-poppins">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-blue-700">Koushalya Therapy</h1>
          <button
            onClick={() => setNavOpen(true)}
            className="md:hidden text-2xl text-blue-700"
          >
            <FaBars />
          </button>
          <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
            <li className="hover:text-blue-700 cursor-pointer">Home</li>
            <li className="hover:text-blue-700 cursor-pointer">About</li>
            <li className="hover:text-blue-700 cursor-pointer">Services</li>
            <li className="hover:text-blue-700 cursor-pointer">Testimonials</li>
            <li className="hover:text-blue-700 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Mobile Nav */}
        {navOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            className="fixed top-0 left-0 w-3/4 h-full bg-blue-700 text-white p-6 flex flex-col z-50"
          >
            <button
              className="self-end text-2xl mb-8"
              onClick={() => setNavOpen(false)}
            >
              <FaTimes />
            </button>
            <ul className="flex flex-col gap-6 text-lg">
              <li className="hover:text-gray-200 cursor-pointer">Home</li>
              <li className="hover:text-gray-200 cursor-pointer">About</li>
              <li className="hover:text-gray-200 cursor-pointer">Services</li>
              <li className="hover:text-gray-200 cursor-pointer">Testimonials</li>
              <li className="hover:text-gray-200 cursor-pointer">Contact</li>
            </ul>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-28 bg-gradient-to-r from-blue-100 to-blue-200 min-h-screen flex flex-col justify-center items-center text-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524492449090-2bcf75c34d1c')] bg-cover bg-center opacity-20"></div>
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-blue-800 mb-6 relative z-10"
        >
          Healing Minds with Care
        </motion.h2>
        <p className="text-lg md:text-xl max-w-2xl text-gray-700 mb-8 relative z-10">
          Koushalya, a compassionate psychotherapist, helping you overcome challenges and find inner peace.
        </p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-800 transition relative z-10"
        >
          Book a Session
        </motion.button>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white text-center">
        <h3 className="text-3xl font-bold text-blue-800 mb-12">My Services</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-md"
          >
            <FaBrain className="text-4xl text-blue-700 mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2">Cognitive Therapy</h4>
            <p className="text-gray-600">
              Helping clients manage thoughts and behaviors for a healthier mindset.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-gradient-to-br from-pink-50 to-red-100 rounded-2xl shadow-md"
          >
            <FaHeart className="text-4xl text-red-500 mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2">Emotional Healing</h4>
            <p className="text-gray-600">
              Guiding you through stress, anxiety, and emotional challenges.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-md"
          >
            <FaHandsHelping className="text-4xl text-green-600 mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2">Personal Growth</h4>
            <p className="text-gray-600">
              Supporting your journey to self-discovery and personal development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-blue-50 text-center">
        <h3 className="text-3xl font-bold text-blue-800 mb-8">About Koushalya</h3>
        <p className="max-w-3xl mx-auto text-gray-700 text-lg leading-relaxed">
          With years of experience as a psychotherapist, Koushalya is dedicated to creating a safe,
          supportive environment where you can express yourself and heal emotionally. She uses proven
          therapeutic techniques to guide you through challenges and towards a balanced life.
        </p>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white text-center">
        <h3 className="text-3xl font-bold text-blue-800 mb-12">What Clients Say</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          {[ 
            { name: "Ravi", text: "Koushalya helped me manage my anxiety and build confidence." },
            { name: "Priya", text: "Her sessions gave me clarity and peace of mind." },
            { name: "Arun", text: "A compassionate therapist who truly listens." },
          ].map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-blue-50 p-6 rounded-2xl shadow-md"
            >
              <FaQuoteLeft className="text-blue-500 text-2xl mb-4 mx-auto" />
              <p className="text-gray-700 italic mb-4">"{t.text}"</p>
              <h4 className="font-semibold text-blue-700">- {t.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-blue-50 text-center">
        <h3 className="text-3xl font-bold text-blue-800 mb-12">Frequently Asked Questions</h3>
        <div className="max-w-3xl mx-auto text-left">
          {[
            { q: "How do I book a session?", a: "Simply click the 'Book a Session' button and fill in your details." },
            { q: "Are the sessions online?", a: "Yes, both online and offline options are available." },
            { q: "Do you offer group therapy?", a: "Yes, group therapy is available for certain programs." },
          ].map((faq, i) => (
            <div key={i} className="mb-6 bg-white rounded-lg shadow-md">
              <button
                onClick={() => toggleFaq(i)}
                className="w-full flex justify-between items-center p-4 text-lg font-medium text-blue-700"
              >
                {faq.q}
                <span>{faqOpen === i ? "-" : "+"}</span>
              </button>
              {faqOpen === i && (
                <div className="p-4 text-gray-700 border-t">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white text-center">
        <h3 className="text-3xl font-bold text-blue-800 mb-8">Get in Touch</h3>
        <form className="max-w-lg mx-auto flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 text-white py-6 text-center">
        <p>© 2025 Koushalya Therapy. All Rights Reserved.</p>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition"
      >
        <FaWhatsapp className="text-2xl" />
      </a>
    </div>
  );
}

export default App;
