export const MobileMenu = ({ menuOpen, setmenuOpen }) => {
  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ease-in-out
      ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div
        onClick={() => setmenuOpen(false)}
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300
        ${menuOpen ? "opacity-100" : "opacity-0"}`}
      />

      <div
        className={`absolute top-0 left-0 h-full w-72 bg-gradient-to-b from-gray-900 via-gray-800 to-black
        shadow-2xl transform transition-transform duration-300 ease-in-out
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="px-6 py-6 border-b border-white/10">
          <h2 className="text-white text-lg font-bold tracking-wide">Menu</h2>
          <p className="text-white/50 text-sm">Navigate your space</p>
        </div>

        <div className="flex flex-col px-6 py-6 space-y-2">
          {[
            { label: "Home", href: "#home" },
            { label: "About", href: "#about" },
            { label: "Projects", href: "#projects" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setmenuOpen(false)}
              className="group relative text-white/80 hover:text-white text-lg font-medium py-2 transition-all"
            >
              <span className="relative z-10">{item.label}</span>
              <span className="absolute inset-0 rounded-md bg-white/5 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </a>
          ))}
        </div>

        <div className="absolute bottom-6 left-6 text-white/30 text-xs">
          Tap outside to close
        </div>
      </div>
    </div>
  );
};
