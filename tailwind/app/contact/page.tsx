"use client";
import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-6 md:p-10">
        {/* Heading */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-6">
          Contact Us
        </h1>

        {/* Form */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <input
            type="text"
            placeholder="Full Name"
            className="border p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Phone */}
          <input
            type="text"
            placeholder="Phone Number"
            className="border p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Subject */}
          <input
            type="text"
            placeholder="Subject"
            className="border p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Message */}
          <textarea
            placeholder="Your Message..."
            rows="4"
            className="border p-3 rounded-lg w-full md:col-span-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            className="md:col-span-2 bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Page;
