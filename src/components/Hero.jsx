import React from 'react'

const Hero = () => {
  return (
        <section
      id="home"
      className="w-[95%] mx-auto px-8 md:px-16 py-16 flex flex-col md:flex-row items-center justify-between gap-12 bg-[#f5f3ff]"
    >

      {/* Left Side - Text */}
      <div className="flex-1">

        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
          I don't teach code;
          <br />
          I <span className="text-violet-700">coach developers</span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-lg leading-relaxed">
          Learn, build and grow with personalized
          coaching and practical projects.
        </p>

        <button className="mt-8 px-8 py-4 bg-violet-700 hover:bg-violet-800 text-white font-semibold rounded-full shadow-lg transition duration-300">
          Start Learning →
        </button>

      </div>

      {/* Right Side - Illustration */}
      <div className="flex-1 relative flex justify-center items-center">

        {/* React Badge */}
        <div className="absolute top-5 left-0 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg">
          ⚛️ React
        </div>

        {/* Next.js Badge */}
        <div className="absolute top-24 left-0 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg">
          ▲ Next.js
        </div>

        {/* Node.js Badge */}
        <div className="absolute top-28 right-0 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg">
          🟢 Node.js
        </div>

        {/* Developer */}
        <div className="text-center">

          <p className="text-violet-700 font-bold text-xl italic mb-4">
            Learn How to Learn
          </p>

          <div className="text-8xl mb-3">
            👨🏻‍💻
          </div>

          <div className="bg-slate-800 text-white w-64 h-36 rounded-t-xl mx-auto flex items-center justify-center shadow-xl">
            <span className="text-4xl">{"</>"}</span>
          </div>

          <div className="bg-slate-600 w-80 h-3 rounded-full mx-auto shadow-lg"></div>

        </div>

      </div>

    </section>
  )
}

export default Hero
