import { Link } from "react-router-dom";

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0d0b14] text-white flex flex-col">
      <main className="flex-1 flex flex-col items-center justify-center px-5 py-14 relative">
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-[520px] h-[520px] rounded-full border border-white/5" />
        </div>

        <div className="relative w-full max-w-[400px]">{children}</div>

        <div className="relative w-full max-w-[400px] flex justify-between text-[10px] text-gray-500 mt-4">
          <span>🛡 256-Bit Runic Cipher</span>
          <Link to="/about" className="hover:text-yellow-400 transition">
            ❓ Archival Help Desk
          </Link>
        </div>
      </main>

      <footer className="border-t border-white/10 px-6 md:px-10 py-7">
        <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row justify-between gap-5">
          <div>
            <h2 className="font-serif text-lg">📖 Fantasy Encyclopedia</h2>
            <p className="text-gray-500 text-[10px] mt-2">
              The solemn illuminated compendium of realms, relics, and esoteric arcana.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-[10px] text-gray-400 tracking-widest">
            <Link to="/explore" className="hover:text-yellow-400">MONSTERS</Link>
            <Link to="/explore" className="hover:text-yellow-400">SPELLS</Link>
            <Link to="/explore" className="hover:text-yellow-400">CLASSES</Link>
            <Link to="/explore" className="hover:text-yellow-400">RACES</Link>
            <Link to="/explore" className="hover:text-yellow-400">EQUIPMENT</Link>
          </div>
        </div>
        <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between gap-2 text-[10px] text-gray-500 mt-5 pt-4 border-t border-white/5">
          <p>
            Powered by the D&amp;D 5e Open API (
            <a href="https://www.dnd5eapi.co/" target="_blank" rel="noreferrer" className="text-yellow-400">
              dnd5eapi.co
            </a>
            )
          </p>
          <p>© 2026 Fantasy Encyclopedia. Archival open-gaming reference &amp; grimoire.</p>
        </div>
      </footer>
    </div>
  );
}

export default AuthLayout;