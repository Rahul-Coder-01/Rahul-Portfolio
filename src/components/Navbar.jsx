
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <nav className="relative flex items-center justify-between px-6 md:px-16 py-5 bg-slate-950 border-b border-slate-800">
      <a href="#home" className="text-2xl font-bold text-white">
        Rahul<span className="text-violet-500">.dev</span>
      </a>

      <ul className={`${menuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-row gap-6 absolute md:static top-full left-0 w-full md:w-auto bg-slate-950 p-6 md:p-0 z-50`}>
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-slate-300 hover:text-violet-400 transition"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <a href="#contact" className="hidden md:block bg-violet-600 text-white px-5 py-2 rounded-lg">
        Hire Me
      </a>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-white text-2xl"
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </nav>
  );
}

export default Navbar;
