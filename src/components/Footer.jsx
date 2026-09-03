// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="text-center py-6 text-sm text-gray-500 space-y-2">
      <div className="flex items-center justify-center gap-4 text-gray-400">
        <a
          href="https://github.com/simarjeetsarora"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#b9a6f1] transition"
        >
          GitHub
        </a>
        <span className="text-gray-700">•</span>
        <a
          href="https://www.linkedin.com/in/simarjeet-singh-arora-310934267/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#b9a6f1] transition"
        >
          LinkedIn
        </a>
      </div>
      <p>© {new Date().getFullYear()} Simarjeet Singh Arora. All rights reserved.</p>
    </footer>
  );
}
