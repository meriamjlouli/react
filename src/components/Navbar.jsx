import React from 'react'

const Navbar = () => {
  return (
<nav className="w-[95%] mx-auto mt-5 px-8 py-4 flex justify-between items-center bg-white rounded-2xl shadow-md">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <span className="text-3xl font-bold text-violet-700">
          {"</>"}
        </span>

        <h2 className="text-2xl font-bold text-slate-900">
          IEJ <span className="text-violet-700">Coach</span>
        </h2>
      </div>

      {/* Navigation Links */}
      <ul className="flex items-center gap-9">

        <li>
          <a
            href="#home"
            className="text-violet-700 font-semibold border-b-2 border-violet-700 pb-3"
          >
            🏠 Home
          </a>
        </li>

        <li>
          <a href="#courses" className="text-slate-800 font-semibold hover:text-violet-700 transition">
            🎓 Courses
          </a>
        </li>

        <li>
          <a href="#about" className="text-slate-800 font-semibold hover:text-violet-700 transition">
            ⓘ About
          </a>
        </li>

        <li>
          <a href="#contact" className="text-slate-800 font-semibold hover:text-violet-700 transition">
            ✉ Contact
          </a>
        </li>

      </ul>

      {/* Booking Button */}
      <button className="bg-violet-700 hover:bg-violet-800 text-white font-semibold px-5 py-3 rounded-xl transition">
        ▣ Book a Session
      </button>

    </nav>
  )
}

export default Navbar
