import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const loadSettings = () => {
  try {
    return JSON.parse(localStorage.getItem("fe-settings")) || {};
  } catch {
    return {};
  }
};

const menu = [
  { id: "account", label: "Account Credentials", icon: "🪪" },
  { id: "appearance", label: "Appearance & Theme", icon: "🎨" },
  { id: "preferences", label: "Archival Preferences", icon: "🗂️" },
  { id: "privacy", label: "Privacy & Local Storage", icon: "🛡️" },
  { id: "danger", label: "Danger Sanctum", icon: "⚠️" },
];

function Toggle({ on, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      className={`w-11 h-6 rounded-full p-0.5 transition flex items-center ${
        on ? "bg-purple-700 justify-end" : "bg-[#3a3a40] justify-start"
      }`}
    >
      <span className={`w-5 h-5 rounded-full ${on ? "bg-[#edc477]" : "bg-gray-200"}`} />
    </button>
  );
}

function Card({ id, icon, title, badge, children, danger }) {
  return (
    <section
      id={id}
      className={`rounded-xl p-6 scroll-mt-24 border ${
        danger ? "bg-[#1a0f12] border-red-900/50" : "bg-[#17151f] border-white/10"
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className={`font-serif text-xl flex items-center gap-3 ${danger ? "text-red-300" : ""}`}>
          <span className={danger ? "text-red-400" : "text-yellow-400"}>{icon}</span>
          {title}
        </h2>
        {badge && (
          <span
            className={`text-[9px] tracking-widest px-2 py-1 rounded ${
              danger ? "bg-red-950 text-red-300 border border-red-800" : "bg-[#0f0e15] text-gray-300 border border-white/10"
            }`}
          >
            {badge}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

function Settings() {
  const navigate = useNavigate();
  const saved = loadSettings();

  const [active, setActive] = useState("account");

  // Account
  const [name, setName] = useState(saved.name || "Elian the Scribe");
  const [email, setEmail] = useState(saved.email || "elian@candlemyst.realm");
  const [accountSaved, setAccountSaved] = useState(false);

  // Appearance
  const [theme, setTheme] = useState(saved.theme || "dark");
  const [scale, setScale] = useState(saved.scale || "standard");

  // Preferences
  const [portal, setPortal] = useState(saved.portal || "Monsters & Beasts");
  const [particles, setParticles] = useState(saved.particles ?? true);
  const [compact, setCompact] = useState(saved.compact ?? false);
  const [audio, setAudio] = useState(saved.audio ?? true);

  // Storage
  const [storage, setStorage] = useState({ tomes: 32, bookmarks: 18, spells: 4, index: 820 });
  const [historyCount, setHistoryCount] = useState(32);
  const [pinned, setPinned] = useState(18);

  const [cipherOpen, setCipherOpen] = useState(false);
  const [cipher, setCipher] = useState("");

  const persist = (patch) => {
    try {
      const next = { ...loadSettings(), ...patch };
      localStorage.setItem("fe-settings", JSON.stringify(next));
    } catch {
      /* localStorage ishlamasa e'tibor bermaymiz */
    }
  };

  const goTo = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const saveAccount = () => {
    persist({ name, email });
    setAccountSaved(true);
    setTimeout(() => setAccountSaved(false), 2000);
  };

  const revertAccount = () => {
    const s = loadSettings();
    setName(s.name || "Elian the Scribe");
    setEmail(s.email || "elian@candlemyst.realm");
  };

  const chooseTheme = (t) => {
    setTheme(t);
    persist({ theme: t });
  };

  const chooseScale = (s) => {
    setScale(s);
    persist({ scale: s });
  };

  const clearHistory = () => {
    setHistoryCount(0);
    setStorage((s) => ({ ...s, tomes: 0 }));
  };

  const purgeBookmarks = () => {
    if (!window.confirm("Barcha saqlangan bookmark'lar o'chiriladi. Davom etasizmi?")) return;
    setPinned(0);
    setStorage((s) => ({ ...s, bookmarks: 0 }));
  };

  const logout = () => {
  localStorage.removeItem("fe-current");
  sessionStorage.removeItem("fe-current");
  navigate("/login");
};

  const deleteAccount = () => {
    if (!window.confirm("Akkaunt butunlay o'chiriladi. Buni ortga qaytarib bo'lmaydi. Davom etasizmi?")) return;
    try {
      localStorage.clear();
    } catch {
      /* ignore */
    }
    navigate("/");
  };

  const usedMB = (1.4 * (storage.tomes + storage.bookmarks + 4)) / 54;
  const percent = Math.max(1, Math.round((usedMB / 10) * 100));

  return (
    <div className="min-h-screen bg-[#0d0b14] text-white">
      {/* NAVBAR */}
      

      <main className="max-w-[1100px] mx-auto px-5 md:px-8 py-8">
        {/* BREADCRUMB */}
        <p className="text-[10px] tracking-widest text-gray-400 mb-5">
          <Link to="/" className="hover:text-yellow-400">⌂ HOME</Link> /{" "}
          <span className="text-yellow-400">SANCTUM SETTINGS</span>
        </p>

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-serif">
              Sanctum Settings <span className="text-yellow-400 italic text-3xl">& Codex Preferences</span>
            </h1>
            <p className="text-gray-400 text-sm mt-3 max-w-xl leading-6">
              Calibrate your archival workstation, bind grimoire visual appearances, and oversee your
              candlelit scholar credentials.
            </p>
          </div>

          <div className="self-start bg-[#17151f] border border-white/10 rounded-lg px-4 py-2 text-[10px]">
            <p className="text-gray-500 tracking-widest">CODEX SYNC</p>
            <p className="text-yellow-300 mt-1">● Candlekeep Node VII</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6">
          {/* SIDEBAR */}
          <aside className="space-y-4 lg:sticky lg:top-24 self-start">
            <div className="bg-[#17151f] border border-white/10 rounded-lg p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded bg-gradient-to-br from-purple-900 to-[#2a1f10] flex items-center justify-center text-2xl">
                🧙‍♀️
              </div>
              <div>
                <p className="font-serif text-lg leading-tight">
                  Elian <span className="text-yellow-400 text-sm">✔</span>
                </p>
                <p className="text-[9px] tracking-wider text-gray-400 mt-1">ARCH-SCRIBE LEVEL 9</p>
                <p className="text-[10px] text-gray-500">Candlekeep Scriptoria</p>
              </div>
            </div>

            <div className="bg-[#17151f] border border-white/10 rounded-lg p-2">
              {menu.map((m) => (
                <button
                  key={m.id}
                  onClick={() => goTo(m.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs transition ${
                    active === m.id
                      ? "bg-[#2a2530] text-white"
                      : "text-gray-300 hover:bg-white/5"
                  } ${m.id === "danger" ? "text-red-300" : ""}`}
                >
                  <span className="flex items-center gap-3">
                    <span>{m.icon}</span>
                    {m.label}
                  </span>
                  {active === m.id && m.id !== "danger" && (
                    <span className="w-1 h-4 bg-[#edc477] rounded" />
                  )}
                  {m.id === "privacy" && (
                    <span className="text-[9px] bg-white/10 px-1.5 py-0.5 rounded">{percent}%</span>
                  )}
                </button>
              ))}
            </div>

            <div className="bg-[#17151f] border border-white/10 rounded-lg p-4">
              <p className="text-[9px] tracking-widest text-gray-400">✦ ARCANE SHORTCUT</p>
              <p className="text-[11px] text-gray-300 mt-2 leading-5">
                Toggle high-density DM statblocks anywhere with{" "}
                <span className="bg-[#2a2a30] px-1.5 py-0.5 rounded text-[10px]">Shift+Alt+D</span>
              </p>
            </div>
          </aside>

          {/* CONTENT */}
          <div className="space-y-6">
            {/* ACCOUNT */}
            <Card id="account" icon="🪪" title="Account Credentials" badge="CODEX SANCTUM ID #8492">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-[9px] tracking-widest text-gray-400 mb-1">
                    <span>SCHOLAR MONIKER</span>
                    <span>PUBLICLY VISIBLE</span>
                  </div>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#0f0e15] border border-white/10 rounded px-3 py-2.5 text-sm outline-none focus:border-yellow-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[9px] tracking-widest text-gray-400 mb-1">
                    <span>ASTRAL COURIER ADDRESS</span>
                    <span className="text-green-400">SECURED</span>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0f0e15] border border-white/10 rounded px-3 py-2.5 text-sm outline-none focus:border-yellow-500"
                  />
                </div>
              </div>

              <div className="bg-[#0f0e15] border border-white/5 rounded-lg p-4 mt-4">
                <div className="flex justify-between items-center gap-3">
                  <div>
                    <p className="font-serif">Secret Cipher Phrase</p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      Last mutated 3 moon cycles ago across Candlekeep wards.
                    </p>
                  </div>
                  <button
                    onClick={() => setCipherOpen(!cipherOpen)}
                    className="bg-[#202024] hover:bg-[#2a2a30] border border-white/10 text-xs px-3 py-2 rounded transition"
                  >
                    🔑 Update Cipher
                  </button>
                </div>

                {cipherOpen && (
                  <div className="flex gap-2 mt-3">
                    <input
                      type="password"
                      value={cipher}
                      onChange={(e) => setCipher(e.target.value)}
                      placeholder="New cipher phrase"
                      className="flex-1 bg-[#17151f] border border-white/10 rounded px-3 py-2 text-sm outline-none focus:border-yellow-500"
                    />
                    <button
                      onClick={() => {
                        setCipher("");
                        setCipherOpen(false);
                      }}
                      disabled={cipher.length < 6}
                      className="bg-[#edc477] text-black text-xs px-4 rounded disabled:opacity-40"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>

              <div className="flex justify-end items-center gap-4 mt-5">
                {accountSaved && <span className="text-green-400 text-xs">✓ Saved</span>}
                <button onClick={revertAccount} className="text-xs text-gray-300 hover:text-white">
                  Revert Changes
                </button>
                <button
                  onClick={saveAccount}
                  className="bg-[#edc477] hover:bg-yellow-300 text-black text-xs font-semibold px-5 py-2.5 rounded transition"
                >
                  💾 Save Account Changes
                </button>
              </div>
            </Card>

            {/* APPEARANCE */}
            <Card id="appearance" icon="🎨" title="Appearance & Codex Theme" badge="RUNIC STYLER">
              <p className="text-xs text-gray-400 mb-4 leading-5">
                Select the dimensional illumination style of the compendium. Changes apply instantly
                across all spellbooks, class registries, and encounter planners.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Dark */}
                <button
                  onClick={() => chooseTheme("dark")}
                  className={`text-left rounded-lg p-3 border transition ${
                    theme === "dark" ? "border-yellow-500 bg-[#1b1822]" : "border-white/10 bg-[#13111a]"
                  }`}
                >
                  <div className="flex justify-between text-xs mb-3">
                    <span>🌙 Dark Fantasy</span>
                    {theme === "dark" && (
                      <span className="text-[9px] bg-yellow-700/40 text-yellow-300 px-2 py-0.5 rounded">✓ ACTIVE</span>
                    )}
                  </div>
                  <div className="bg-[#0d0b14] rounded p-3 space-y-2">
                    <div className="h-1.5 w-1/3 bg-[#edc477] rounded" />
                    <div className="flex gap-2">
                      <div className="h-8 w-1/3 bg-[#202024] rounded" />
                      <div className="flex-1 space-y-1.5">
                        <div className="h-3 bg-[#edc477] rounded" />
                        <div className="h-1.5 bg-gray-600 rounded" />
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-3">Volcanic Obsidian, Antique Gold & Violet Arcana</p>
                </button>

                {/* Light */}
                <button
                  onClick={() => chooseTheme("light")}
                  className={`text-left rounded-lg p-3 border transition ${
                    theme === "light" ? "border-yellow-500 bg-[#1b1822]" : "border-white/10 bg-[#13111a]"
                  }`}
                >
                  <div className="flex justify-between text-xs mb-3">
                    <span>☀️ Light Parchment</span>
                    {theme === "light" && (
                      <span className="text-[9px] bg-yellow-700/40 text-yellow-300 px-2 py-0.5 rounded">✓ ACTIVE</span>
                    )}
                  </div>
                  <div className="bg-[#f4ebd9] rounded p-3 space-y-2">
                    <div className="h-1.5 w-1/3 bg-[#6b4f2a] rounded" />
                    <div className="flex gap-2">
                      <div className="h-8 w-1/3 bg-[#e3d4b4] rounded" />
                      <div className="flex-1 space-y-1.5">
                        <div className="h-3 bg-[#3b2a1a] rounded" />
                        <div className="h-1.5 bg-[#a89268] rounded" />
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-3">Warm Aged Vellum (#F4EBD9), Sepia & Walnut</p>
                </button>
              </div>

              <div className="mt-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-lg">Manuscript Typography Scale</h3>
                  <span className="text-[9px] bg-[#0f0e15] border border-white/10 px-2 py-1 rounded tracking-widest">
                    DEFAULT (100%)
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-1 mb-3">
                  Adjust font sizes for optimal reading by candlelight or across widescreen tables.
                </p>

                <div className="grid grid-cols-3 gap-2 bg-[#0f0e15] border border-white/10 rounded-lg p-1.5">
                  {[
                    ["compact", "Aa", "COMPACT", "text-xs"],
                    ["standard", "Aa", "STANDARD", "text-base"],
                    ["elder", "Aa", "ELDER SCHOLAR", "text-xl"],
                  ].map(([key, aa, label, size]) => (
                    <button
                      key={key}
                      onClick={() => chooseScale(key)}
                      className={`py-3 rounded transition ${
                        scale === key ? "bg-[#2a2530] text-yellow-300" : "text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <p className={`font-serif ${size}`}>{aa}</p>
                      <p className="text-[9px] tracking-widest mt-1">{label}</p>
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* PREFERENCES */}
            <Card id="preferences" icon="🗂️" title="Archival Preferences" badge="WORKFLOW">
              <div className="flex justify-between items-center gap-3 bg-[#0f0e15] border border-white/5 rounded-lg p-4">
                <div>
                  <p className="text-sm">Initial Explore Portal</p>
                  <p className="text-[10px] text-gray-500 mt-1">
                    Default compendium domain rendered when accessing the grand index.
                  </p>
                </div>
                <select
                  value={portal}
                  onChange={(e) => {
                    setPortal(e.target.value);
                    persist({ portal: e.target.value });
                  }}
                  className="bg-[#202024] border border-white/10 rounded px-3 py-2 text-xs outline-none"
                >
                  <option>Monsters & Beasts</option>
                  <option>Spells & Arcana</option>
                  <option>Classes</option>
                  <option>Equipment</option>
                </select>
              </div>

              {[
                ["✦", "Arcane Particle Effects & Ambient Glyphs", "Renders gentle falling embers and runic atmospheric shimmer in codex entries.", particles, setParticles, "particles"],
                ["☰", "Compact Statblock Density (Dungeon Master Mode)", "Minimizes whitespace between saving throws, spell slots, and legendary actions.", compact, setCompact, "compact"],
                ["🔊", "Ancient Dialect Phonetics", "Play audio incantations automatically when opening draconic or primordial bestiary profiles.", audio, setAudio, "audio"],
              ].map(([icon, title, desc, value, setter, key]) => (
                <div key={key} className="flex justify-between items-center gap-4 bg-[#0f0e15] border border-white/5 rounded-lg p-4 mt-3">
                  <div className="flex gap-4 items-center">
                    <span className="w-9 h-9 rounded bg-[#202024] flex items-center justify-center text-yellow-400 shrink-0">
                      {icon}
                    </span>
                    <div>
                      <p className="text-sm">{title}</p>
                      <p className="text-[10px] text-gray-500 mt-1">{desc}</p>
                    </div>
                  </div>
                  <Toggle
                    on={value}
                    onChange={(v) => {
                      setter(v);
                      persist({ [key]: v });
                    }}
                  />
                </div>
              ))}
            </Card>

            {/* PRIVACY */}
            <Card id="privacy" icon="🗄️" title="Privacy & Local Storage" badge="DEVICE REALM">
              <p className="text-xs text-gray-400 leading-5 mb-4">
                Manage client-side parchment caches, cached monsters, offline search indices, and recent
                query histories stored within your current vessel browser.
              </p>

              <div className="bg-[#0f0e15] border border-white/5 rounded-lg p-4">
                <div className="flex justify-between text-xs">
                  <span className="text-yellow-400">◉ Grimoire Storage Quota</span>
                  <span className="text-yellow-300">
                    {usedMB.toFixed(1)} MB / 10.0 MB Utilized ({percent}%)
                  </span>
                </div>

                <div className="h-1.5 bg-white/10 rounded mt-3">
                  <div
                    className="h-1.5 rounded bg-gradient-to-r from-purple-500 to-[#edc477]"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
                  {[
                    [storage.tomes, "RECENT TOMES"],
                    [storage.bookmarks, "RELIC BOOKMARKS"],
                    [storage.spells, "CUSTOM SPELLS"],
                    [`${storage.index} KB`, "OFFLINE INDEX"],
                  ].map(([v, l]) => (
                    <div key={l} className="bg-[#17151f] rounded p-3 text-center">
                      <p className="text-lg">{v}</p>
                      <p className="text-[8px] tracking-widest text-gray-500 mt-1">{l}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="bg-[#0f0e15] border border-white/5 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Recent Chronicle Inquiries</p>
                    <span className="text-[9px] bg-yellow-900/40 text-yellow-300 px-2 py-0.5 rounded">
                      {historyCount} Items
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-2 h-10">
                    Purges search queries, breadcrumb trails, and quick-jump history from the topbar grimoire.
                  </p>
                  <button
                    onClick={clearHistory}
                    className="mt-3 bg-[#202024] hover:bg-[#2a2a30] border border-white/10 text-xs px-3 py-2 rounded transition"
                  >
                    🕒 Clear Recent History
                  </button>
                </div>

                <div className="bg-[#0f0e15] border border-white/5 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <p className="text-sm">Local Favorited Runes</p>
                    <span className="text-[9px] bg-yellow-900/40 text-yellow-300 px-2 py-0.5 rounded">
                      {pinned} pinned
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-2 h-10">
                    Destroys browser-stored monster bookmarks and quick-cast spell cards without account sync.
                  </p>
                  <button
                    onClick={purgeBookmarks}
                    className="mt-3 bg-[#202024] hover:bg-[#2a2a30] border border-white/10 text-xs px-3 py-2 rounded transition"
                  >
                    🗑 Purge Local Bookmarks
                  </button>
                </div>
              </div>
            </Card>

            {/* DANGER */}
            <Card id="danger" icon="☠" title="Danger Sanctum & Revocation" badge="IRREVERSIBLE" danger>
              <p className="text-xs text-gray-400 leading-5 mb-4">
                These enchantments affect your permanent scholar registry across all Candlekeep archives.
                Exercise solemn caution before striking the seal.
              </p>

              <div className="flex justify-between items-center gap-3 bg-[#0f0e15] border border-white/5 rounded-lg p-4">
                <div>
                  <p className="text-sm">Terminate Active Scholar Session</p>
                  <p className="text-[10px] text-gray-500 mt-1">
                    Sign out of Elian the Scribe on this vessel while retaining cloud grimoires.
                  </p>
                </div>
                <button
                  onClick={logout}
                  className="bg-[#202024] hover:bg-[#2a2a30] border border-white/10 text-xs px-4 py-2.5 rounded transition whitespace-nowrap"
                >
                  ⇥ Log Out of Session
                </button>
              </div>

              <div className="flex justify-between items-center gap-3 bg-red-950/30 border border-red-900/40 rounded-lg p-4 mt-3">
                <div>
                  <p className="text-sm text-red-300">Purge Sanctum Inscription (Delete Account)</p>
                  <p className="text-[10px] text-gray-500 mt-1 max-w-md">
                    Irrevocably incinerates your scholar profile, custom homebrew campaigns, saved character
                    stat sheets, and Candlekeep affiliations.
                  </p>
                </div>
                <button
                  onClick={deleteAccount}
                  className="bg-red-700 hover:bg-red-600 text-white text-xs font-semibold px-4 py-2.5 rounded transition whitespace-nowrap"
                >
                  Delete Account
                </button>
              </div>
            </Card>
          </div>
        </div>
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
            <span>MONSTERS</span>
            <span>SPELLS</span>
            <span>CLASSES</span>
            <span>RACES</span>
            <span>EQUIPMENT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Settings;