import type React from "react"

const Hero: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center sm:mt-72 mt-44 text-center md:pb-64 pb-32 px-4 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="text-5xl mb-4">
          Transform Your Habits, <span className="text-blue-500">Together</span>
        </h1>
        <p className="text-xl text-neutral-300 mb-8">
          Plynt is more than just a habit tracker. It&#39;s a community-driven platform that turns personal growth into
          a shared journey. Build habits, connect with like-minded individuals, and celebrate each other&#39;s progress.
        </p>
      </div>
      <button className="bg-neutral-300 text-stone-950 py-2 px-4 rounded-lg text-base transition duration-300 ease-in-out transform hover:bg-blue-500 focus:bg-blue-500">
        Join the Community
      </button>
    </div>
  )
}

export default Hero

