"use client";
import Image from "next/image";
import React from "react";

const ContactPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gradient-to-r from-indigo-700 to-purple-700 rounded-3xl shadow-2xl p-6 max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1604079628590-2a9c049d1cba"
          alt="Animation Contact"
          width={900}
          height={500}
          className="rounded-xl mb-6"
        />
        <h1 className="text-4xl font-extrabold text-yellow-300 mb-4">
          Contact Us
        </h1>
        <p className="text-lg text-gray-100">
          Get in touch for animation projects, VFX collaborations, and creative motion work.
        </p>
      </div>
    </section>
  );
};

export default ContactPage;
