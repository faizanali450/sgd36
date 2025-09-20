"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gradient-to-r from-pink-600 to-indigo-600 rounded-3xl shadow-2xl p-6 max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1604079628044-9431a1c4433f"
          alt="Animation About"
          width={900}
          height={500}
          className="rounded-xl mb-6"
        />
        <h1 className="text-4xl font-extrabold text-yellow-300 mb-4">
          About Animations
        </h1>
        <p className="text-lg text-gray-100">
          We design animations that bring imagination to life using modern tools.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
