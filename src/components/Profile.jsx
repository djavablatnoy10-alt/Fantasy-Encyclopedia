import { useState } from "react";
import { Link } from "react-router-dom";

const grimoire = [
  {
    name: "Ancient Red Dragon",
    type: "monsters",
    sub: "GARGANTUAN DRAGON • CHAOTIC EVIL",
    icon: "🐉",
    desc: "Legendary armor class 22, immolating fire breath (26d6 fire damage, DC 24 Dexterity save). Sovereign of ash-swept peaks.",
    tags: ["CR 24", "FIRE SOVEREIGN"],
  },
  {
    name: "Disintegrate",
    type: "spells",
    sub: "6TH-LEVEL TRANSMUTATION • 1 ACTION",
    icon: "✨",
    desc: "A thin green ray shoots toward the target. If reduced to 0 hit points, creature is dissolved into a pile of fine gray dust.",
    tags: ["RANGE 60FT", "DEX DC 18"],
  },
  {
    name: "Bag of Holding",
    type: "relics",
    sub: "WONDROUS ITEM • UNCOMMON",
    icon: "🎒",
    desc: "This sack has an interior space considerably larger than its outside dimensions, roughly 2 feet in diameter at the mouth.",
    tags: ["500 LBS CAP", "SPATIAL"],
  },
  {
    name: "Staff of the Magi",
    type: "relics",
    sub: "STAFF • LEGENDARY (ATTUNED)",
    icon: "🪄",
    desc: "50 charges of supreme arcane absorption and planar retributive strike. Revered weapon of high archmages.",
    tags: ["ATTUNED 3/3", "ARCANA +2"],
  },
];

const filters = [
  { key: "all", label: "All (36)" },
  { key: "spells", label: "Spells (18)" },
  { key: "monsters", label: "Beasts & Fiends (12)" },
  { key: "relics", label: "Relics (4)" },
];

const security = [
  { icon: "✉️", title: "Scholar Realm Mail", sub: "elian@candlemyst.realm", badge: "✓ VERIFIED", style: "border border-white/20 text-gray-300" },
  { icon: "🎲", title: "D&D Beyond Link", sub: "Attuned: Scribe_Elian_99", badge: "CONNECTED", style: "bg-purple-700/60 text-purple-100" },
  { icon: "🔑", title: "Google SSO", sub: "Google Account", badge: "BIND", style: "bg-white/10 text-gray-300" },
  { icon: "🛡️", title: "Two-Factor Glyph", sub: "Authenticator App", badge: "ACTIVE", style: "bg-white/10 text-gray-300" },
];

const stats = [
  { label: "BOOKMARKED CODICES", value: 34, unit: "Entries", note: "Saved across 6 realm volumes", icon: "🔖", bar: "w-[70%]", color: "bg-[#edc477]" },
  { label: "CATALOGED MONSTERS", value: 12, unit: "Bestiary", note: "Focus: Draconic & Fiendish CR 15+", icon: "💀", bar: "w-[40%]", color: "bg-purple-400" },
  { label: "SPELLS INSCRIBED", value: 18, unit: "Arcana", note: "4 Rituals, 14 Prepared Evocations", icon: "✨", bar: "w-[60%]", color: "bg-[#edc477]" },
  { label: "RELICS BOUND", value: 4, unit: "Artifacts", note: "Attunement limit (3 of 3 Active)", icon: "🛡️", bar: "w-full", color: "bg-[#edc477]" },
];

function Profile() {
  const [tab, setTab] = useState("grimoire");
  const [filter, setFilter] = useState("all");
  const [saved, setSaved] = useState([]);
  const [notes, setNotes] = useState("");

  const items = grimoire.filter((i) => filter === "all" || i.type === filter);

  const toggleSave = (name) =>
    setSaved((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );

  return (
    <div className="min-h-screen bg-[#0d0b14] text-white">
      <main className="max-w-[1100px] mx-auto px-5 md:px-8 py-8">
        {/* BREADCRUMB */}
        <div className="flex flex-wrap justify-between items-center gap-2 text-[10px] tracking-widest text-gray-400 mb-6">
          <p>
            <Link to="/" className="hover:text-yellow-400">ARCHIVES</Link> / CURATORS /{" "}
            <span className="text-yellow-400">DOSSIER #719-EL</span>
          </p>
          <p className="text-yellow-300">● SANCTUM SYNCED • HIGH TIER</p>
        </div>

        {/* PROFILE CARD */}
        <section className="bg-[#17151f] border border-white/10 rounded-xl p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6">
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-28 h-28 rounded-lg border-2 border-yellow-600/50 bg-gradient-to-br from-purple-900 to-[#2a1f10] flex items-center justify-center text-5xl shrink-0">
              🧙‍♀️
            </div>

            <div>
              <h2 className="text-3xl font-serif">
                Elian the Scribe{" "}
                <span className="text-[9px] tracking-widest text-gray-400 align-middle">ARCHIVIST IX</span>
              </h2>
              <p className="text-yellow-400 italic font-serif mt-1">Master Chronicler of the Silver Citadel</p>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-gray-400 mt-3">
                <span>@ elian@candlemyst.realm</span>
                <span>📅 Member since: Solstice, Yr 1042 (Mar 2024)</span>
                <span>● High Loremaster</span>
                <span>⚔️ Arcane Evocation & Wyrm Lore</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 w-full md:w-48">
            <Link to="/settings" className="bg-[#edc477] hover:bg-yellow-300 text-black text-xs font-semibold py-2.5 rounded transition text-center">
              ✎ Edit Profile
            </Link>
            <button className="bg-[#202024] hover:bg-[#2a2a30] text-xs py-2.5 rounded border border-white/10 transition">
              ⟳ Change Password
            </button>
            <button className="bg-[#202024] hover:bg-[#2a2a30] text-xs py-2.5 rounded border border-white/10 transition">
              ⇪ Share Sanctum Rune
            </button>
          </div>
        </section>

        {/* STATS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#17151f] border border-white/10 rounded-lg p-4">
              <div className="flex justify-between text-[9px] tracking-widest text-gray-400">
                <span>{s.label}</span>
                <span>{s.icon}</span>
              </div>
              <p className="mt-3">
                <span className="text-4xl font-serif">{s.value}</span>{" "}
                <span className="text-yellow-400 italic font-serif text-sm">{s.unit}</span>
              </p>
              <p className="text-[10px] text-gray-400 mt-2">{s.note}</p>
              <div className="h-1 bg-white/10 rounded mt-3">
                <div className={`h-1 rounded ${s.bar} ${s.color}`} />
              </div>
            </div>
          ))}
        </section>

        {/* CONTENT GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 mt-6">
          {/* LEFT */}
          <div>
            {/* Tabs */}
            <div className="grid grid-cols-3 bg-[#17151f] border border-white/10 rounded-lg p-1 text-xs">
              {[
                ["grimoire", "📖 Personal Grimoire", "34"],
                ["inquiries", "🕒 Recent Inquiries"],
                ["notes", "📝 Table Notes"],
              ].map(([key, label, badge]) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className={`py-2.5 rounded transition ${
                    tab === key ? "bg-[#edc477] text-black font-semibold" : "text-gray-300 hover:bg-white/5"
                  }`}
                >
                  {label}
                  {badge && (
                    <span className="ml-2 text-[9px] bg-black/30 px-1.5 py-0.5 rounded">{badge}</span>
                  )}
                </button>
              ))}
            </div>

            {/* GRIMOIRE */}
            {tab === "grimoire" && (
              <>
                <div className="flex flex-wrap justify-between items-center gap-3 mt-4">
                  <div className="flex flex-wrap gap-2">
                    {filters.map((f) => (
                      <button
                        key={f.key}
                        onClick={() => setFilter(f.key)}
                        className={`text-[10px] px-3 py-1.5 rounded-full transition ${
                          filter === f.key
                            ? "bg-[#edc477] text-black"
                            : "bg-[#202024] text-gray-300 hover:bg-[#333]"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-gray-400">
                    Sorted by: <span className="text-yellow-400">Attunement Priority</span>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  {items.map((it) => (
                    <div key={it.name} className="bg-[#17151f] border border-white/10 hover:border-yellow-500/40 transition rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-3">
                          <span className="text-yellow-400 text-lg">{it.icon}</span>
                          <div>
                            <h3 className="font-serif text-lg leading-tight">{it.name}</h3>
                            <p className="text-[9px] tracking-wider text-gray-400 mt-1">{it.sub}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleSave(it.name)}
                          className={saved.includes(it.name) ? "text-yellow-400" : "text-gray-500 hover:text-yellow-400"}
                        >
                          {saved.includes(it.name) ? "★" : "☆"}
                        </button>
                      </div>

                      <p className="text-gray-400 text-xs leading-5 mt-3 h-16 overflow-hidden">{it.desc}</p>

                      <div className="flex justify-between items-center mt-4">
                        <div className="flex gap-2">
                          {it.tags.map((t) => (
                            <span key={t} className="text-[9px] bg-[#2a2a30] text-gray-300 px-2 py-1 rounded">{t}</span>
                          ))}
                        </div>
                        <Link to="/explore" className="text-yellow-400 text-[10px] hover:underline">
                          Consult Codex →
                        </Link>
                      </div>
                    </div>
                  ))}

                  {items.length === 0 && (
                    <p className="text-gray-400 text-sm col-span-full text-center py-8">Nothing inscribed yet.</p>
                  )}
                </div>
              </>
            )}

            {/* RECENT INQUIRIES */}
            {tab === "inquiries" && (
              <div className="mt-4 bg-[#17151f] border border-white/10 rounded-lg divide-y divide-white/5">
                {["Fireball", "Aboleth", "Druid", "Backpack", "Lich"].map((q, i) => (
                  <div key={q} className="flex justify-between px-4 py-3 text-sm">
                    <span>🔍 {q}</span>
                    <span className="text-[10px] text-gray-500">{i + 1}h ago</span>
                  </div>
                ))}
              </div>
            )}

            {/* TABLE NOTES */}
            {tab === "notes" && (
              <div className="mt-4">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Write your campaign notes here..."
                  className="w-full h-48 bg-[#17151f] border border-white/10 rounded-lg p-4 text-sm outline-none focus:border-yellow-500 resize-none"
                />
                <p className="text-[10px] text-gray-500 mt-2">{notes.length} characters</p>
              </div>
            )}
          </div>

          {/* RIGHT */}
          <aside className="space-y-4">
            {/* Security */}
            <div className="bg-[#17151f] border border-white/10 rounded-lg p-5">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-lg">Sanctum Security</h3>
                <span className="text-yellow-400">🛡️</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">
                Account telemetry, multi-realm identity seals, and connected arcane conduits.
              </p>

              <div className="mt-4 space-y-2">
                {security.map((s) => (
                  <div key={s.title} className="flex justify-between items-center bg-[#0f0e15] border border-white/5 rounded-md px-3 py-2.5">
                    <div className="flex gap-3 items-center">
                      <span className="text-sm">{s.icon}</span>
                      <div>
                        <p className="text-xs">{s.title}</p>
                        <p className="text-[9px] text-gray-500">{s.sub}</p>
                      </div>
                    </div>
                    <span className={`text-[8px] tracking-wider px-2 py-1 rounded-full ${s.style}`}>{s.badge}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/settings"
                className="w-full flex justify-between items-center text-xs text-gray-300 hover:text-yellow-400 mt-4 transition"
              >
                <span>⚙ Manage Full Sanctum Settings</span>
                <span>›</span>
              </Link>
            </div>

            {/* Prestige */}
            <div className="bg-[#17151f] border border-white/10 rounded-lg p-5">
              <div className="flex justify-between text-[9px] tracking-widest">
                <span className="text-gray-400">SANCTUM CONTRIBUTION</span>
                <span className="text-yellow-400">Tier VII</span>
              </div>
              <h3 className="font-serif text-xl mt-2">Archival Prestige Score</h3>
              <p className="text-[11px] text-gray-400 mt-2 leading-4">
                You are among the top 3% of active scribes in the Candlekeep Network.
              </p>

              <div className="flex justify-between items-end mt-4">
                <p>
                  <span className="text-3xl font-serif text-yellow-400">1,480</span>{" "}
                  <span className="text-[9px] text-gray-400">ARCANE XP</span>
                </p>
                <span className="text-[10px] text-green-400">+12% this cycle</span>
              </div>

              <svg viewBox="0 0 200 40" className="w-full h-10 mt-2">
                <polyline
                  fill="none"
                  stroke="#edc477"
                  strokeWidth="2"
                  points="0,30 30,28 60,32 90,22 120,26 150,12 180,16 200,8"
                />
              </svg>

              <div className="flex justify-between text-[9px] text-gray-500 border-t border-white/10 mt-2 pt-2">
                <span>Next Honor: High Chancellor</span>
                <span>1,500 XP required</span>
              </div>
            </div>

            {/* Export */}
            <button className="w-full flex justify-between items-center bg-[#17151f] border border-white/10 hover:border-yellow-500/40 rounded-lg p-4 text-left transition">
              <div className="flex gap-3 items-center">
                <span>☁️</span>
                <div>
                  <p className="text-xs">Offline Grimoire Export</p>
                  <p className="text-[9px] text-gray-500">Download encrypted JSON/PDF</p>
                </div>
              </div>
              <span className="border border-white/20 rounded px-2 py-1 text-xs">⇩</span>
            </button>
          </aside>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 mt-10 px-6 md:px-10 py-7">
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
      </footer>
    </div>
  );
}

export default Profile;