// src/components/Contact/Contact.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us! We’ll reach out soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-12 px-5 bg-black/90 text-white backdrop-blur-md min-h-screen"
    >
      {/* Back to Home Button */}
      <div className="mb-6">
        <Link
          to="/"
          className="text-orange-500 font-semibold hover:underline"
        >
          ← Back to Home
        </Link>
      </div>

      <h2 className="text-3xl font-bold text-center mb-10 text-white">
        Contact Us
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Left Side: Contact Info */}
        <div className="space-y-5">
          <h3 className="text-2xl font-semibold text-orange-500">Get in Touch</h3>
          <p className="text-gray-300">
            Have questions or need help with your fitness journey? We’re here to
            assist you.
          </p>
          <p>
            <span className="font-semibold text-orange-400">Phone:</span> +91 98765 43210
          </p>
          <p>
            <span className="font-semibold text-orange-400">Email:</span> fitzone@example.com
          </p>
          <p>
            <span className="font-semibold text-orange-400">Address:</span> Jodhpur, Rajasthan
          </p>
          <p>
            <span className="font-semibold text-orange-400">Hours:</span> Mon–Sat: 6AM – 10PM
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 pt-3">
            <a href="#" className="hover:text-orange-400 transition">Instagram</a>
            <a href="#" className="hover:text-orange-400 transition">Facebook</a>
            <a href="#" className="hover:text-orange-400 transition">YouTube</a>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-black/70 p-6 rounded-xl shadow-lg backdrop-blur-sm border border-orange-500/30"
        >
          <div className="mb-4">
            <label className="block mb-1 font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 rounded-md bg-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Your Name"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 rounded-md bg-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Your Email"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-semibold">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 rounded-md bg-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-orange-500 h-28"
              placeholder="Write your message..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white font-semibold py-2 rounded-md hover:bg-orange-600 transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
