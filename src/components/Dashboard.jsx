import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const initialRecent = [
  { id: 1, name: "Ancient Red Dragon", badge: "CR 24", badgeColor: "bg-red-700", tag: "Gargantuan Dragon", icon: "🐉", desc: "Arrogant tyrants of burning mountain peaks and subterranean hoards, their volcanic breath immolates...", time: "14m ago", action: "Examine" },
  { id: 2, name: "Fireball", badge: "3RD LEVEL", badgeColor: "bg-purple-700", tag: "Evocation", icon: "🔥", desc: "A bright streak flashes from your pointing finger to a destination you choose, blossoming with a low roar into an...", time: "1h ago", action: "Cast Grimoire" },
  { id: 3, name: "Moonblade", badge: "LEGENDARY", badgeColor: "bg-[#c99a3d] text-black", tag: "Attunement", icon: "🗡️", desc: "Passed down through generations of noble elven lineages, holding the awakened memories and runes of its forebears.", time: "3h ago", action: "Examine" },
  { id: 4, name: "Lich", badge: "CR 21", badgeColor: "bg-red-700", tag: "Medium Undead", icon: "💀", desc: "A master of necromancy who embraces undeath as a path toward forbidden eternity, bound to their spectral...", time: "5h ago", action: "Examine" },
];

const initialFavs = [
  { id: 1, type: "monsters", name: "Adult Gold Dragon", badge: "CR 17", icon: "🛡️", meta: "AC 19 • HP 256 • Fire & Weakening Breath" },
  { id: 2, type: "spells", name: "Counterspell", badge: "3RD ABJURATION", icon: "⚡", meta: "Casting: 1 Reaction • Range: 60 ft • Instantaneous negation" },
  { id: 3, type: "items", name: "Cloak of Invisibility", badge: "LEGENDARY WONDROUS", icon: "👁️", meta: "Attunement required • Total concealment (2 hrs)" },
  { id: 4, type: "monsters", name: "Mind Flayer", badge: "CR 7 ABERRATION", icon: "🧠", meta: "AC 15 • HP 71 • Mind Blast (DC 15 Int)" },
  { id: 5, type: "spells", name: "Misty Step", badge: "2ND CONJURATION", icon: "✨", meta: "Casting: 1 Bonus Action • Range: Self (30 ft teleport)" },
];

const favTabs = [
  ["all", "All"],
  ["monsters", "Monsters"],
  ["spells", "Spells"],
  ["items", "Items"],
];

const log = [
  { icon: "🔖", text: "Fireball spell transcribed into your favorites.", time: "29 minutes ago" },
  { icon: "🏅", text: "Honorific upgraded to Arch-Scholar of Candlekeep.", time: "3 hours ago" },
  { icon: "🔄", text: "New D&D 5e SRD 5.1 errata re-indexed successfully.", time: "Yesterday" },
];

const slotsInit = [
  { label: "1st", total: 4, used: 1 },
  { label: "2nd", total: 3, used: 1 },
  { label: "3rd", total: 3, used: 1 },
  { label: "4th", total: 1, used: 0 },
];

const dragons = [
  {
    side: "CHAOTIC EVIL", name: "Ancient Red Dragon", cr: "CR 24", crColor: "bg-red-800",
    ac: 22, acNote: "28d20 + 252", hp: 546, hpNote: "28d20 + 252", speed: "80 ft",
    speedNote: "Fly 80ft/Burrow", stats: [["STR", 30, "+10"], ["DEX", 10, "+0"], ["CON", 29, "+9"], ["INT", 18, "+4"], ["WIS", 15, "+2"], ["CHA", 23, "+6"]],
    breathName: "Fire Breath (Recharge 5–6)", breathDmg: "26d6 Fire",
    breath: "90-foot cone. DC 24 Dex save for half. Total configuration.",
  },
  {
    side: "LAWFUL GOOD", name: "Adult Gold Dragon", cr: "CR 17", crColor: "bg-[#8a6a2b]",
    ac: 19, acNote: "Natural Armor", hp: 256, hpNote: "19d12 + 133", speed: "80 ft",
    speedNote: "Fly 80ft/Swim 40ft", stats: [["STR", 27, "+8"], ["DEX", 14, "+2"], ["CON", 25, "+7"], ["INT", 16, "+3"], ["WIS", 15, "+2"], ["CHA", 24, "+7"]],
    breathName: "Weakening / Fire", breathDmg: "12d10 Fire",
    breath: "60-foot cone. DC 21 Str save or disadvantage on Str attack rolls/checks for 1 min.",
  },
];

function Dashboard() {
  const navigate = useNavigate();
  const [recent, setRecent] = useState(initialRecent);
  const [favs, setFavs] = useState(initialFavs);
  const [favTab, setFavTab] = useState("all");
  const [marked, setMarked] = useState(["Adult Gold Dragon"]);
  const [relicSaved, setRelicSaved] = useState(true);
  const [slots, setSlots] = useState(slotsInit);

  const filteredFavs = favs.filter((f) => favTab === "all" || f.type === favTab);

  const countOf = (key) =>
    key === "all" ? favs.length : favs.filter((f) => f.type === key).length;

  const toggleMark = (name) =>
    setMarked((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]));

  const toggleSlot = (li, di) =>
    setSlots((prev) =>
      prev.map((s, i) => {
        if (i !== li) return s;
        const filledNow = s.total - s.used;
        const isFull = di < filledNow;
        return { ...s, used: isFull ? Math.min(s.total, s.used + 1) : Math.max(0, s.used - 1) };
      })
    );

  const exportJSON = () => {
    const data = { exportedAt: new Date().toISOString(), favorites: favs, recent, spellSlots: slots };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "grimoire-export.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const stats = [
    { label: "SAVED MONSTERS", value: 12, icon: "🐞", foot: "12 bookmarked", right: "Highest: CR 24" },
    { label: "MASTERED SPELLS", value: 8, icon: "✦", foot: "8 prepared today", right: "Evocation affinity", accent: true },
    { label: "RELICS & ITEMS", value: 5, icon: "⚔️", foot: "5 cataloged", right: "3 Attuned" },
    { label: "LORE TRANSCRIPTIONS", value: 4, icon: "📝", foot: "4 complete folios", right: "SRD 5.1 Rules" },
  ];

  return (
    <div className="min-h-screen bg-[#0d0b14] text-white">
      <main className="max-w-[1100px] mx-auto px-5 md:px-8 py-8">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#1c1b22] border border-white/10 rounded-xl p-6 md:p-10 flex flex-col lg:flex-row justify-between gap-8">
          <div>
            <p className="text-[10px] tracking-widest">
              <span className="text-yellow-400">GRIMOIRE SANCTUM ● ARCANE 5E</span>{" "}
              <span className="text-purple-300 ml-2">● Aether Synced</span>
            </p>
            <h1 className="text-4xl md:text-6xl font-serif mt-4 leading-tight">
              Greetings,{" "}
              <span className="italic text-[#edc477]">Arch-Scholar Elian</span>
            </h1>
            <p className="text-gray-300 text-sm leading-6 mt-4 max-w-md">
              Your personal grimoire sanctum. 14 scrolls transcribed, 3 active bookmarks, and 2 recent
              arcane discoveries waiting in study.
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-start gap-2 relative z-10">
            <button
              onClick={() => navigate("/explore")}
              className="bg-[#edc477] hover:bg-yellow-300 text-black text-xs font-semibold px-4 py-2.5 rounded transition whitespace-nowrap"
            >
              ✦ Discover Something Random
            </button>
            <Link to="/explore" className="bg-[#2a2a30] hover:bg-[#34343b] text-xs px-4 py-2.5 rounded transition whitespace-nowrap">
              📖 Grand Codex
            </Link>
            <a href="#compare" className="bg-[#0f0e15] hover:bg-black text-xs px-4 py-2.5 rounded transition whitespace-nowrap">
              ✦ Compare
            </a>
          </div>
        </section>

        {/* STATS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className={`bg-[#17151f] border rounded-lg p-4 ${s.accent ? "border-purple-500/30" : "border-white/10"}`}
            >
              <div className="flex justify-between items-start">
                <p className="text-[10px] tracking-wider text-gray-300">{s.label}</p>
                <span className="w-9 h-9 rounded bg-[#202024] flex items-center justify-center text-yellow-400">
                  {s.icon}
                </span>
              </div>
              <p className="text-4xl font-serif mt-1">{s.value}</p>
              <div className="flex justify-between text-[10px] text-gray-400 mt-3">
                <span className={s.accent ? "text-purple-300" : ""}>{s.foot}</span>
                <span>{s.right}</span>
              </div>
            </div>
          ))}
        </section>

        {/* MAIN GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-[1fr_310px] gap-6 mt-8">
          {/* LEFT */}
          <div className="space-y-8 min-w-0">
            {/* RECENT */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-serif text-2xl">
                  <span className="text-yellow-400 text-sm mr-2">●</span>
                  Recently Viewed Discoveries
                </h2>
                <button onClick={() => setRecent([])} className="text-[11px] text-gray-300 hover:text-yellow-400">
                  🗑 Clear
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recent.map((r) => (
                  <div key={r.id} className="bg-[#1c1b22] border border-white/10 hover:border-yellow-500/40 transition rounded-lg p-3">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 rounded bg-gradient-to-br from-[#2a1f2f] to-[#14121a] flex items-center justify-center text-2xl shrink-0">
                        {r.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <div className="flex flex-wrap gap-1.5">
                            <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${r.badgeColor}`}>{r.badge}</span>
                            <span className="text-[9px] bg-[#2a2a30] text-gray-300 px-1.5 py-0.5 rounded">{r.tag}</span>
                          </div>
                          <button
                            onClick={() => setRecent((p) => p.filter((x) => x.id !== r.id))}
                            className="text-gray-500 hover:text-white text-xs"
                          >
                            ✕
                          </button>
                        </div>
                        <h3 className="font-serif text-lg mt-1">{r.name}</h3>
                      </div>
                    </div>

                    <p className="text-[11px] text-gray-400 leading-4 mt-2 h-8 overflow-hidden">{r.desc}</p>

                    <div className="flex justify-between items-center border-t border-white/5 mt-3 pt-2 text-[10px]">
                      <span className="text-gray-500">Viewed {r.time}</span>
                      <Link to="/explore" className="text-yellow-400 hover:underline">{r.action} →</Link>
                    </div>
                  </div>
                ))}

                {recent.length === 0 && (
                  <p className="col-span-full text-center text-gray-500 text-sm py-8">No recent discoveries.</p>
                )}
              </div>
            </div>

            {/* FAVORITES */}
            <div>
              <div className="flex flex-col sm:flex-row justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-serif text-2xl">
                    <span className="text-yellow-400 text-lg mr-2">🔖</span>
                    Personal Collection & Favorites
                  </h2>
                  <p className="text-[11px] text-gray-400 mt-1">
                    Carefully cataloged items, spells, and monsters preserved in your archive.
                  </p>
                </div>

                <div className="flex gap-1 bg-[#17151f] border border-white/10 rounded-lg p-1 self-start text-[11px]">
                  {favTabs.map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setFavTab(key)}
                      className={`px-3 py-1.5 rounded transition ${
                        favTab === key ? "bg-[#edc477] text-black font-semibold" : "text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      {label} ({countOf(key)})
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {filteredFavs.map((f) => (
                  <div key={f.id} className="flex items-center justify-between gap-3 bg-[#1c1b22] border border-white/10 rounded-lg px-4 py-3">
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="w-8 h-8 rounded bg-[#2a2a30] flex items-center justify-center text-yellow-400 shrink-0">
                        {f.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm">
                          {f.name}{" "}
                          <span className="text-[9px] bg-[#3a2f1f] text-yellow-300 px-1.5 py-0.5 rounded ml-1">{f.badge}</span>
                        </p>
                        <p className="text-[10px] text-gray-500 mt-0.5 truncate">{f.meta}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <Link to="/explore" className="text-[10px] bg-[#2a2a30] hover:bg-[#34343b] px-3 py-1.5 rounded transition">
                        Open Entry ↗
                      </Link>
                      <button
                        onClick={() => toggleMark(f.name)}
                        className={marked.includes(f.name) ? "text-yellow-400" : "text-gray-500 hover:text-yellow-400"}
                      >
                        {marked.includes(f.name) ? "★" : "☆"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* COMPARE */}
            <div id="compare" className="bg-[#17151f] border border-white/10 rounded-xl p-5 scroll-mt-24">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <h2 className="font-serif text-2xl">
                    <span className="text-yellow-400 text-lg mr-2">⚖️</span>
                    Draconic Divergence: Comparative Codex
                  </h2>
                  <p className="text-[11px] text-gray-400 mt-1">
                    Live statblock alignment: Ancient Red Dragon vs Adult Gold Dragon
                  </p>
                </div>
                <span className="text-[9px] bg-[#3a2f1f] text-yellow-300 border border-yellow-700/40 px-2 py-1 rounded tracking-wider whitespace-nowrap">
                  SRD 5.1 CALIBRATED
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                {dragons.map((d) => (
                  <div key={d.name} className="bg-[#0f0e15] border border-white/5 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[9px] tracking-widest text-gray-400">{d.side}</p>
                        <h3 className="font-serif text-xl mt-1">{d.name}</h3>
                      </div>
                      <span className={`text-[10px] font-semibold px-2 py-1 rounded ${d.crColor}`}>{d.cr}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                      {[
                        ["ARMOR CLASS", d.ac, d.acNote, "text-yellow-400"],
                        ["HIT POINTS", d.hp, d.hpNote, "text-white"],
                        ["SPEED", d.speed, d.speedNote, "text-white"],
                      ].map(([l, v, n, c]) => (
                        <div key={l} className="bg-[#17151f] rounded p-2">
                          <p className="text-[8px] tracking-wider text-gray-500">{l}</p>
                          <p className={`font-serif text-xl ${c}`}>{v}</p>
                          <p className="text-[8px] text-gray-500">{n}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-6 gap-1 mt-3 text-center">
                      {d.stats.map(([k, v, m]) => (
                        <div key={k} className="bg-[#17151f] rounded py-1.5">
                          <p className="text-[8px] text-gray-500">{k}</p>
                          <p className="text-xs">{v}</p>
                          <p className="text-[8px] text-gray-500">{m}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#17151f] rounded p-3 mt-3">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-yellow-300">🔥 {d.breathName}</span>
                        <span className="text-yellow-300">{d.breathDmg}</span>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1 leading-4">{d.breath}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#0f0e15] border border-white/5 rounded-lg p-4 mt-4">
                <div className="flex justify-between text-[10px] tracking-wider text-gray-300">
                  <span>THREAT & SURVIVABILITY INDEX</span>
                  <span>
                    <span className="text-red-400">● Red Dragon</span>{" "}
                    <span className="text-yellow-400 ml-3">● Gold Dragon</span>
                  </span>
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                      <span>Hit Points (Survival Threshold)</span>
                      <span>Red: 546 HP / Gold: 256 HP</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded overflow-hidden relative">
                      <div className="absolute h-2 bg-[#f4a3a3] rounded" style={{ width: "100%" }} />
                      <div className="absolute h-2 bg-[#c99a3d] rounded" style={{ width: `${(256 / 546) * 100}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                      <span>Max Breath Damage (Volatile Alpha Strike)</span>
                      <span>Red: 154 max / Gold: 120 max</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded overflow-hidden relative">
                      <div className="absolute h-2 bg-[#f4a3a3] rounded" style={{ width: "100%" }} />
                      <div className="absolute h-2 bg-[#c99a3d] rounded" style={{ width: `${(120 / 154) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <aside className="space-y-5">
            {/* RELIC OF THE DAY */}
            <div className="bg-gradient-to-b from-[#1e1a2b] to-[#17151f] border border-white/10 rounded-xl p-4">
              <div className="flex justify-between items-center">
                <span className="text-[9px] tracking-widest bg-purple-900/60 text-purple-200 px-2 py-1 rounded">
                  ✦ RELIC OF THE DAY
                </span>
                <button
                  onClick={() => setRelicSaved(!relicSaved)}
                  className={relicSaved ? "text-yellow-400" : "text-gray-500"}
                >
                  {relicSaved ? "🔖" : "▫️"}
                </button>
              </div>

              <div className="relative h-44 rounded-lg mt-3 overflow-hidden bg-gradient-to-br from-[#14213d] via-[#2a1b4d] to-[#0b0915] flex items-center justify-center text-7xl">
                🪄
                <span className="absolute bottom-2 left-2 text-[9px] bg-black/60 px-2 py-1 rounded">
                  Staff ● Requires Attunement
                </span>
                <span className="absolute bottom-2 right-2 text-[9px] bg-[#c99a3d] text-black px-2 py-1 rounded">
                  50 Charges
                </span>
              </div>

              <h3 className="font-serif text-xl mt-3">Staff of the Magi</h3>
              <p className="text-[11px] text-gray-400 leading-5 mt-1">
                An apex arcane focus allowing the wielder to absorb incoming spells, conjure planar
                portals, and execute catastrophic retributive strikes.
              </p>

              <div className="flex justify-between items-center bg-[#0f0e15] border border-white/5 rounded p-3 mt-3">
                <div>
                  <p className="text-[8px] tracking-widest text-gray-500">SPELL ABSORPTION</p>
                  <p className="text-xs">Reaction Cancel</p>
                </div>
                <Link to="/explore" className="bg-[#edc477] text-black text-[11px] font-semibold px-3 py-2 rounded">
                  Inspect Relic
                </Link>
              </div>
            </div>

            {/* LOG */}
            <div className="bg-[#17151f] border border-white/10 rounded-xl p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-serif text-lg">
                  <span className="text-yellow-400 mr-2">⏱</span>Sanctum Log
                </h3>
                <span className="text-[9px] text-gray-500">Real-time</span>
              </div>

              <div className="space-y-2">
                {log.map((l, i) => (
                  <div key={i} className="flex gap-3 bg-[#0f0e15] border border-white/5 rounded p-3">
                    <span className="w-7 h-7 rounded bg-[#2a2a30] flex items-center justify-center text-xs shrink-0">
                      {l.icon}
                    </span>
                    <div>
                      <p className="text-[11px] leading-4">{l.text}</p>
                      <p className="text-[9px] text-gray-500 mt-1">{l.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SYNC */}
            <div className="bg-[#17151f] border border-white/10 rounded-xl p-4">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-lg">
                  <span className="text-yellow-400 mr-2">🗄</span>Grimoire Synchrony
                </h3>
                <span className="w-2 h-2 rounded-full bg-yellow-400" />
              </div>
              <p className="text-[10px] text-gray-500 mt-1">Browser Local Vault: active client-side offline storage.</p>

              <div className="bg-[#0f0e15] border border-white/5 rounded p-3 mt-3">
                <div className="flex justify-between text-[10px]">
                  <span className="text-gray-300">Archival Footprint</span>
                  <span className="text-yellow-300">14.2 KB / 5.0 MB</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded mt-2">
                  <div className="h-1.5 w-[3%] bg-[#edc477] rounded" />
                </div>
                <div className="flex justify-between text-[9px] text-gray-500 mt-2">
                  <span>99.77% Capacity Available</span>
                  <span>889-356 Memory</span>
                </div>
              </div>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={exportJSON}
                  className="flex-1 bg-[#2a2a30] hover:bg-[#34343b] text-[11px] py-2 rounded transition"
                >
                  ⇩ Export JSON
                </button>
                <button
                  onClick={() => {
                    setRecent(initialRecent);
                    setFavs(initialFavs);
                    setSlots(slotsInit);
                  }}
                  className="bg-[#2a2a30] hover:bg-[#34343b] text-[11px] px-3 rounded transition"
                  title="Reset"
                >
                  ⟳
                </button>
              </div>
            </div>

            {/* SPELL SLOTS */}
            <div className="bg-[#17151f] border border-white/10 rounded-xl p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-serif text-lg">Daily Arcane Reserves</h3>
                <span className="text-[9px] tracking-widest text-yellow-400">SPELL SLOTS</span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {slots.map((s, li) => (
                  <div key={s.label} className="bg-[#0f0e15] border border-white/5 rounded p-2 text-center">
                    <p className="text-[9px] text-gray-400">{s.label}</p>
                    <div className="flex justify-center gap-1 mt-2 flex-wrap">
                      {Array.from({ length: s.total }).map((_, di) => (
                        <button
                          key={di}
                          onClick={() => toggleSlot(li, di)}
                          className={`w-2 h-2 rounded-full ${
                            di < s.total - s.used ? "bg-[#edc477]" : "bg-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-gray-500 mt-2">Nuqtani bosib slotni ishlating / tiklang.</p>
            </div>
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

export default Dashboard;