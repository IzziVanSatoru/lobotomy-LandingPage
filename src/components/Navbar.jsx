const Navbar = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#111] text-white shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="text-lg font-bold tracking-wide text-[#e63946]">
          Lobotomy Corp
        </div>
        <ul className="hidden md:flex gap-6 text-sm">
          <li>
            <a href="#hero" className="hover:text-[#e63946] transition duration-300">
              Home
            </a>
          </li>
          <li>
            <a href="#company-profile" className="hover:text-[#e63946] transition duration-300">
              Company Profile
            </a>
          </li>
          <li>
            <a href="#company-history" className="hover:text-[#e63946] transition duration-300">
              Company History
            </a>
          </li>
          <li>
            <a href="#employee-list" className="hover:text-[#e63946] transition duration-300">
              Employees
            </a>
          </li>
          <li>
            <a href="#job-vacancy" className="hover:text-[#e63946] transition duration-300">
              Job Vacancy
            </a>
          </li>
          <li>
            <a href="#abnormalities" className="hover:text-[#e63946] transition duration-300">
              Abnormalities
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
