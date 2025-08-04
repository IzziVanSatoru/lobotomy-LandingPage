// src/components/Footer.jsx
const Footer = () => {
  return (
    <footer className="bg-[#1c1c1e] text-gray-400 text-sm py-4 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-xs">&copy; {new Date().getFullYear()} Lobotomy Corporation. All rights reserved.</p>
        <div className="flex gap-4">
          <a
            href="#"
            className="hover:text-[#e63946] transition-colors duration-200"
          >
            Privacy
          </a>
          <a
            href="#"
            className="hover:text-[#e63946] transition-colors duration-200"
          >
            Terms
          </a>
          <a
            href="#"
            className="hover:text-[#e63946] transition-colors duration-200"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
