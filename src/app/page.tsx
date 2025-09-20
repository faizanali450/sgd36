"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gradient-to-r from-black-600 to-black-500 rounded-3xl shadow-2xl p-6 max-w-3xl">
        <img
          src="animie.jpg"
          alt="Animation Home"
          width={900}
          height={500}
          className="rounded-xl mb-6"
        />
        <h1 className="text-4xl font-extrabold text-yellow-300 mb-4">
          Animation World
        </h1>
        <p className="text-lg text-gray-100">
          Step into the world of creativity, motion graphics, and visual effects.
        </p>
      </div>
    </main>
  );
};

export default HomePage;
