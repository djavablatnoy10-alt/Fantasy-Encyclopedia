import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const defaultItems = [
  {
    id: 1,
    type: "monsters",
    label: "MONSTER • CR 24",
    name: "Ancient Red Dragon",
    icon: "🐉",
    gradient: "from-[#5a2a14] via-[#2a1410] to-[#120c0c]",
    stats: [
      ["♡", "HP:", "546"],
      ["🛡", "AC:", "22"],
    ],
    desc: "Gargantuan dragon (chaotic evil). Sovereign pyromancer of scorched ash peaks with legendary actions and...",
  },
  {
    id: 2,
    type: "spells",
    label: "SPELL • 3RD LEVEL EVOCATION",
    name: "Fireball",
    icon: "🔥",
    gradient: "from-[#3a2a5a] via-[#1d1633] to-[#0f0c1a]",
    stats: [
      ["➤", "RANGE:", "150 ft"],
      ["✦", "DMG:", "8d6 Fire"],
    ],
    desc: "A bright streak flashes from your pointing finger to a destination you choose within range, detonating with a low...",
  },
  {
    id: 3,
    type: "items",
    label: "EQUIPMENT • VERY RARE",
    name: "Sunforged Longsword",
    icon: "🗡️",
    gradient: "from-[#2a2a3a] via-[#1a1a24] to-[#0e0e14]",
    stats: [
      ["⚔", "TYPE:", "Martial Melee"],
      ["🗡", "DMG:", "1d8+2 Slashing"],
    ],
    desc: "Forged within the heart of a fallen solar fragment. When wielded against undead or fiends, its runic blade emanates...",
  },
];

const chips = [
  ["all", "All Saved", "🔖"],
  ["monsters", "Monsters", "🐲"],
  ["spells", "Spells", "✦"],
  ["items", "Equipment & Items", "⚔"],
  ["classes", "Classes", "🛡"],
];

const features = [
  { icon: "📥", title: "Offline Synchrony", text: "Favorites persist locally inside your browser storage for instant table-side access during campaigns." },
  { icon: "🖨", title: "Grimoire Handouts", text: "Use the Export tool to compile formatted statblocks into parchment-styled printable encounter sheets." },
  { icon: "🔗", title: "Party Sharing", text: "Generate encoded astral runes to share your curated lists with fellow players or dungeon masters." },
];

const STORAGE_KEY = "fe-favorites";

const loadItems = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultItems;
  } catch {
    return defaultItems;
  }
};

function Favorites() {
  const [items, setItems] = useState(loadItems);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const countOf = (key) =>
    key === "all" ? items.length : items.filter((i) => i.type === key).length;

  const visible = items.filter(
    (i) =>
      (filter === "all" || i.type === filter) &&
      i.name.toLowerCase().includes(query.toLowerCase())
  );

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const clearAll = () => {
    if (items.length === 0) return;
    if (!window.confirm("Barcha saqlanganlar o'chiriladi. Davom etasizmi?")) return;
    setItems([]);
  };

  const exportCollection = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "saved-codex.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareRune = async () => {
    try {
      const rune = btoa(unescape(encodeURIComponent(JSON.stringify(items.map((i) => i.name)))));
      await navigator.clipboard.writeText(rune);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Nusxalab bo'lmadi.");
    }
  };

  const simulate = () => {
    if (items.length === 0) setItems(defaultItems);
    else setItems([]);
  };

  return (
    <div className="min-h-screen bg-[#0d0b14] text-white">
      <main className="max-w-[1000px] mx-auto px-5 md:px-8 py-8">
        {/* BREADCRUMB */}
        <p className="text-[9px] tracking-widest text-gray-400">
          COMPENDIUM <span className="mx-1">‖</span> GRIMOIRE ARCHIVES <span className="mx-1">‖</span>{" "}
          <span className="text-yellow-400">INSCRIBED RELIQUARY</span>
        </p>

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mt-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif">
              Saved Codex <span className="italic text-[#edc477]">& Favorites</span>
            </h1>
            <p className="text-gray-400 text-sm leading-6 mt-3 max-w-md">
              Your personal grimoire of bookmarked monsters, spells, magical items, and lore transcribed
              from ancient astral vaults.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="text-yellow-300 mr-2">● {items.length} items saved</span>
            <button
              onClick={exportCollection}
              disabled={items.length === 0}
              className="bg-[#1c1b22] border border-white/10 hover:border-yellow-500/50 px-3 py-2 rounded transition disabled:opacity-40"
            >
              ⇩ Export Collection
            </button>
            <button
              onClick={clearAll}
              disabled={items.length === 0}
              className="bg-[#1c1b22] border border-white/10 hover:border-red-500/50 px-3 py-2 rounded transition disabled:opacity-40"
            >
              🗑 Clear All
            </button>
          </div>
        </div>

        {/* FILTERS */}
        <div className="flex flex-col md:flex-row justify-between gap-3 mt-6">
          <div className="flex flex-wrap gap-2">
            {chips.map(([key, label, icon]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`flex items-center gap-2 text-[11px] px-3 py-1.5 rounded-full border transition ${
                  filter === key
                    ? "bg-[#edc477] text-black border-[#edc477] font-semibold"
                    : "bg-[#17151f] text-gray-300 border-white/10 hover:border-yellow-500/40"
                }`}
              >
                <span>{icon}</span>
                {label}
                <span
                  className={`text-[9px] px-1.5 rounded ${
                    filter === key ? "bg-black/20" : "bg-white/10"
                  }`}
                >
                  {countOf(key)}
                </span>
              </button>
            ))}
          </div>

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="≡ Filter saved codex..."
            className="bg-[#17151f] border border-white/10 focus:border-yellow-500 rounded px-3 py-2 text-xs outline-none w-full md:w-56"
          />
        </div>

        {/* GRID */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
            {visible.map((it) => (
              <div
                key={it.id}
                className="bg-[#17151f] border border-white/10 hover:border-yellow-500/40 transition rounded-xl overflow-hidden flex flex-col"
              >
                <div className={`relative h-40 bg-gradient-to-br ${it.gradient} flex items-center justify-center text-7xl`}>
                  <span className="opacity-80">{it.icon}</span>

                  <span className="absolute top-3 left-3 text-[8px] tracking-wider bg-black/60 border border-white/10 px-2 py-1 rounded">
                    {it.label}
                  </span>

                  <button
                    onClick={() => remove(it.id)}
                    title="Remove"
                    className="absolute top-3 right-3 w-6 h-6 rounded bg-black/60 border border-white/10 text-red-400 hover:text-red-300 text-xs"
                  >
                    ♥
                  </button>

                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#17151f] to-transparent" />
                  <h3 className="absolute bottom-3 left-4 font-serif text-xl">{it.name}</h3>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex gap-2">
                    {it.stats.map(([icon, label, value]) => (
                      <div
                        key={label}
                        className="flex-1 flex items-center gap-1.5 bg-[#0f0e15] border border-white/5 rounded px-2 py-1.5 text-[10px]"
                      >
                        <span className="text-gray-400">{icon}</span>
                        <span className="text-gray-400">{label}</span>
                        <span className="text-white">{value}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] text-gray-400 leading-4 mt-3 h-8 overflow-hidden">{it.desc}</p>

                  <div className="flex justify-between items-center mt-auto pt-4 text-[11px]">
                    <Link to="/explore" className="text-yellow-400 hover:underline">
                      View Details →
                    </Link>
                    <button onClick={() => remove(it.id)} className="text-gray-400 hover:text-red-300">
                      🔖 Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 bg-[#17151f] border border-dashed border-white/10 rounded-xl text-center py-14 text-gray-400 text-sm">
            {items.length === 0
              ? "Your collection is empty."
              : "No saved codex matches your filter."}
          </div>
        )}

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-8 text-[9px] tracking-widest text-gray-500">
          <div className="flex-1 border-t border-white/10" />
          📖 ARCHIVAL STATE SYSTEM
          <div className="flex-1 border-t border-white/10" />
        </div>

        {/* EMPTY STATE EXHIBITION */}
        <section className="bg-[#17151f] border border-white/10 rounded-xl p-5 md:p-7">
          <div className="flex justify-between items-start gap-3">
            <div>
              <p className="text-[9px] tracking-widest text-yellow-400">INTERACTIVE EXHIBITION</p>
              <h2 className="font-serif text-xl mt-1">Grimoire Empty State Experience</h2>
            </div>
            <button
              onClick={simulate}
              className="bg-[#26252c] hover:bg-[#2e2d35] border border-white/10 text-[11px] px-3 py-2 rounded transition"
            >
              ⇄ {items.length === 0 ? "Restore Demo Data" : "Simulate Clear All"}
            </button>
          </div>

          <div className="mt-5 rounded-lg bg-gradient-to-b from-[#0f0e18] to-[#14121c] border border-white/5 py-14 px-5 text-center relative overflow-hidden">
            <div className="mx-auto w-28 h-28 rounded-full border border-yellow-700/40 flex items-center justify-center relative">
              <div className="absolute inset-2 rounded-full border border-dashed border-yellow-700/30" />
              <span className="text-5xl">📖</span>
            </div>

            <h3 className="font-serif text-3xl mt-8 max-w-sm mx-auto leading-tight">
              Your collection is waiting to be discovered.
            </h3>
            <p className="text-gray-400 text-xs leading-5 mt-3 max-w-sm mx-auto">
              Bookmark monsters for combat encounters, spells for your spellbook, or magical items for loot
              tables across the cosmos.
            </p>

            <Link
              to="/explore"
              className="inline-block mt-6 bg-[#edc477] hover:bg-yellow-300 text-black text-xs font-semibold px-5 py-2.5 rounded shadow-lg shadow-yellow-900/30 transition"
            >
              📖 Explore Encyclopedia
            </Link>
          </div>
        </section>
      </main>

      {/* FEATURE CARDS */}
      <section className="max-w-[1000px] mx-auto px-5 md:px-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.title} className="bg-[#17151f] border border-white/10 rounded-lg p-4 flex gap-3">
              <span className="w-8 h-8 rounded bg-[#26252c] flex items-center justify-center text-sm shrink-0">
                {f.icon}
              </span>
              <div>
                <h3 className="text-sm">{f.title}</h3>
                <p className="text-[11px] text-gray-400 leading-4 mt-1">{f.text}</p>
                {f.title === "Party Sharing" && (
                  <button
                    onClick={shareRune}
                    disabled={items.length === 0}
                    className="text-[10px] text-yellow-400 hover:underline mt-2 disabled:opacity-40"
                  >
                    {copied ? "✓ Rune copied" : "Generate rune →"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 md:px-10 py-7">
        <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row justify-between gap-5">
          <div>
            <h2 className="font-serif text-lg">Fantasy Encyclopedia</h2>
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
        <div className="max-w-[1000px] mx-auto flex flex-col sm:flex-row justify-between gap-2 text-[10px] text-gray-500 mt-5 pt-4 border-t border-white/5">
          <p>
            Powered by the D&amp;D 5e Open API (
            <a href="https://www.dnd5eapi.co/" target="_blank" rel="noreferrer" className="text-yellow-400">
              dnd5eapi.co
            </a>
            )
          </p>
          <p>© 2026 Fantasy Encyclopedia. Archival open-gaming reference.</p>
        </div>
      </footer>
    </div>
  );
}

export default Favorites;