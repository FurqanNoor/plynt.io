import React from "react";

const Hero: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center mt-72 text-center md:pb-64 pb-16">
      <div className="max-w-3xl">
        <h1 className="text-5xl font-bold mb-4">
          Transform Your Habits,{" "}
          <span className="text-purple-500">Together</span>
        </h1>
        <p className="text-xl text-stone-300 mb-8">
          Plynt is more than just a habit tracker. It&#39;s a community-driven
          platform that turns personal growth into a shared journey. Build
          habits, connect with like-minded individuals, and celebrate each
          other&#39;s progress.
        </p>
      </div>
      <button className="bg-stone-100 text-stone-950 py-2 px-4 rounded-lg text-base transition duration-300 ease-in-out transform hover:bg-purple-300 focus:bg-purple-300">
        Join the Community
      </button>
    </div>
  );
};

export default Hero;
