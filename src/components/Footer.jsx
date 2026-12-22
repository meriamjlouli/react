
function Footer() {
  return (
    <footer className="w-[95%] mx-auto bg-[#151b38] text-white px-8 md:px-12 pt-10 pb-6 rounded-b-2xl">

      {/* Footer Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-8">

        {/* Column 1 - Logo */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl font-bold text-white">
              {"</>"}
            </span>

            <h2 className="text-2xl font-bold">
              IEJ <span className="text-violet-400">Coach</span>
            </h2>
          </div>

          <p className="text-gray-400">
            Learn. Build. Grow.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="md:border-l md:border-gray-600 md:pl-12">
          <h3 className="font-bold text-lg mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-300">

            <li>
              <a href="#home" className="hover:text-violet-400 transition">
                ⌂ Home
              </a>
            </li>

            <li>
              <a href="#courses" className="hover:text-violet-400 transition">
                🎓 Courses
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-violet-400 transition">
                ⓘ About
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-violet-400 transition">
                ☎ Contact
              </a>
            </li>

          </ul>
        </div>

        {/* Column 3 - Social Media */}
        <div className="md:border-l md:border-gray-600 md:pl-12">

          <h3 className="font-bold text-lg mb-5">
            Follow Us
          </h3>

          <div className="flex items-center gap-6 text-2xl">

            <a href="#" className="hover:text-violet-400 transition" aria-label="LinkedIn">
              in
            </a>

            <a href="#" className="hover:text-violet-400 transition" aria-label="YouTube">
              ▶
            </a>

            <a href="#" className="hover:text-violet-400 transition" aria-label="GitHub">
              ◉
            </a>

            <a href="#" className="hover:text-violet-400 transition" aria-label="Twitter">
              ♥
            </a>

          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 pt-5 text-center">

        <p className="text-gray-400 text-sm">
          © 2026 IEJ Coach. All rights reserved.
          <span className="text-violet-400 ml-2">♥</span>
        </p>

      </div>

    </footer>
  );
}

export default Footer;
