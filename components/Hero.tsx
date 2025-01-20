import React from "react";

const Hero: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen text-center px-6">
      <div className="max-w-3xl">
        <h1 className="text-5xl font-bold mb-4">
          Transform Your Habits,{" "}
          <span className="text-purple-500">Together</span>
        </h1>
        <p className="text-lg text-stone-300 mb-8">
          Plynt is more than just a habit tracker. It&#39;s a community-driven
          platform that turns personal growth into a shared journey. Build
          habits, connect with like-minded individuals, and celebrate each
          other&#39;s progress.
        </p>
      </div>
      <button className="bg-stone-100 font-semibold text-black py-2 px-4 rounded-lg text-lg transition duration-300 ease-in-out transform hover:bg-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-600">
        Join the Community
      </button>
    </div>
  );
};

export default Hero;
