import { useEffect } from "react";

export const Navbar = ({ menuOpen, setmenuOpen }) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 w-full z-40 bg-[rgba(10,10,10,0.8)] backdrop-blur-lg shadow-lg pt-5">
      
      <div className="flex justify-between items-center h-16 w-full px-4 md:px-8">
        {/* Logo hidden on small screens */}
        <a href="#home" className="hidden md:block font-mono text-xl font-bold text-white ml-4 md:ml-8">
          Deep<span className="text-blue-500">.Grg</span>
        </a>

        {/* Container for links + hamburger */}
        <div className="flex items-center space-x-8 max-w-5xl ml-auto mr-4 md:mr-8">
          {/* Desktop links with slight padding-left */}
          <div className="hidden md:flex items-center space-x-8 pl-4 md:pl-50">
            <a href="#home" onClick={() => setmenuOpen(false)} className="text-gray-300 hover:text-white transition-colors">
              Home
            </a>

            <a href="#about" onClick={() => setmenuOpen(false)} className="text-gray-300 hover:text-white transition-colors">
              About
            </a>

            <a href="#projects" onClick={() => setmenuOpen(false)} className="text-gray-300 hover:text-white transition-colors">
              Projects
            </a>

            <a href="#contact" onClick={() => setmenuOpen(false)} className="text-gray-300 hover:text-white transition-colors">
              Contact
            </a>
            
          </div>

          {/* Mobile hamburger icon slightly left */}
          <div
            className="md:hidden absolute right-20 flex items-center justify-center cursor-pointer z-50 text-white text-2xl select-none"
            onClick={() => setmenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </div>
        </div>
      </div>
    </nav>
  );
};
