import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const sections = [
    { id: "about", label: "About" },
    { id: "experience", label: "Co-curriculars" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/30 dark:bg-black/30 backdrop-blur-md shadow-md z-50 transition-colors duration-300">
      <nav className="max-w-380 mx-auto flex items-center justify-between px-6 py-4 text-white dark:text-white">
        {/* Logo */}
        <div className="text-3xl md:text-5xl font-extrabold tracking-wide text-white dark:text-white hover:text-[#6a569e] transition duration-300">
          <a href="#home" className="no-underline cursor-pointer">
            Simar
          </a>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-4 text-sm font-semibold ml-auto">
          {sections.map(({ id, label }, index) => (
            <li
              key={id}
              className="animate-fade-in-up"
              style={{
                animationDelay: `${index * 0.1}s`,
                animationFillMode: "both",
              }}
            >
              <a
                href={`#${id}`}
                className="group inline-block px-4 py-2 rounded-full border border-[#6a569e]/30 bg-[#6a569e]/10 dark:bg-[#6a569e]/20 hover:bg-[#6a569e] hover:text-white transform transition-all duration-300 hover:scale-105 shadow-sm"
              >
                {label}
              </a>
            </li>
          ))}
          <li className="animate-fade-in-up" style={{ animationDelay: `${sections.length * 0.1}s`, animationFillMode: "both" }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 rounded-full bg-[#6a569e] text-white hover:bg-[#7c68b3] transform transition-all duration-300 hover:scale-105 shadow-sm"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Hamburger Icon */}
        <button
          className="md:hidden text-white dark:text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-black/80 text-white px-6 pb-4 space-y-2 transition-all duration-300">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setIsOpen(false)}
              className="block w-full px-4 py-2 rounded-full border border-[#6a569e]/30 bg-[#6a569e]/10 hover:bg-[#6a569e] text-center font-semibold"
            >
              {label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="block w-full px-4 py-2 rounded-full bg-[#6a569e] text-white text-center font-semibold"
          >
            Resume
          </a>
        </div>
      )}
    </header>
  );
}
