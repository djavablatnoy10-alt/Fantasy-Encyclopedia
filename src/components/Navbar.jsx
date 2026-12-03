import { NavLink, Link } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/explore", label: "Explore" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/favorites", label: "Favorites" },
  { to: "/about", label: "About" },
];

function Navbar({ search = "", onSearchChange, placeholder = "Search lore, spells, bestiary..." }) {
  return (
    <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 px-6 md:px-10 py-3 bg-[#17151f]/95 backdrop-blur-md border-b border-white/10 text-white">
      <Link to="/" className="text-lg md:text-xl font-serif font-bold tracking-wide">
        📖 Fantasy Encyclopedia
      </Link>

      <div className="flex flex-wrap items-center gap-5 md:gap-7 text-sm text-gray-300">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              isActive
                ? "text-yellow-400 border-b-2 border-yellow-400 py-2.5 transition"
                : "hover:text-yellow-400 py-2.5 transition"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {onSearchChange ? (
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="hidden md:block bg-[#0e0d14] border border-white/10 focus:border-yellow-500/60 rounded-lg px-4 py-2 text-xs outline-none w-52"
            placeholder={placeholder}
          />
        ) : (
          <Link
            to="/explore"
            className="hidden md:flex items-center justify-between bg-[#0e0d14] border border-white/10 hover:border-yellow-500/40 rounded-lg px-4 py-2 text-xs text-gray-400 w-52 transition"
          >
            <span className="truncate">{placeholder}</span>
          </Link>
        )}

        <Link
          to="/profile"
          aria-label="Profile"
          className="w-9 h-9 rounded-full bg-[#edc477] text-black flex items-center justify-center ring-2 ring-yellow-500/50 hover:bg-yellow-300 transition"
        >
          👤
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;