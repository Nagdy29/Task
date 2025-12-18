import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-black/70 backdrop-blur z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <h1 className="text-xl font-bold text-sky-400">TechCo</h1>

        <ul className="hidden md:flex gap-8 text-sm">
          <li><a href="#home" className="hover:text-sky-400">Home</a></li>
          <li><a href="#services" className="hover:text-sky-400">Services</a></li>
          <li><a href="#projects" className="hover:text-sky-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-sky-400">Contact</a></li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-slate-900 px-6 py-4 space-y-3">
          {["home", "services", "projects", "contact"].map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className="block hover:text-sky-400"
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
