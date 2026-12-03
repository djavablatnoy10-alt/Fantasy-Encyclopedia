import { useEffect, useState } from "react";
import fant from "../assets/fantasy-bg.png";
import { Link } from "react-router-dom";

const API = "https://www.dnd5eapi.co/api/2014";

function Home() {
  const [counts, setCounts] = useState({
    monsters: 0,
    spells: 0,
    classes: 0,
    gear: 0,
  });

  const [discoveries, setDiscoveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All Tomes");

  const stats = [
    ["🔴", "320+ Monsters"],
    ["🟣", "319 Spells"],
    ["🟡", "12 Classes"],
    ["🟣", "9 Races"],
    ["🟠", "250+ Magic Items"],
  ];

  useEffect(() => {
    async function getData() {
      try {
        const urls = [
          `${API}/monsters`,
          `${API}/spells`,
          `${API}/classes`,
          `${API}/equipment-categories/adventuring-gear`,
          `${API}/monsters/aboleth`,
          `${API}/spells/fireball`,
          `${API}/classes/druid`,
          `${API}/equipment/backpack`,
        ];

        const responses = await Promise.all(urls.map((url) => fetch(url)));

        if (responses.some((res) => !res.ok)) {
          throw new Error("API error");
        }

        const data = await Promise.all(responses.map((res) => res.json()));

        const [
          monsters,
          spells,
          classes,
          gear,
          monster,
          spell,
          characterClass,
          equipment,
        ] = data;

        setCounts({
          monsters: monsters.count,
          spells: spells.count,
          classes: classes.count,
          gear: gear.equipment?.length || 0,
        });

        setDiscoveries([
          {
            name: monster.name,
            category: "Monsters",
            icon: "🐉",
            image: "https://www.dnd5eapi.co/api/2014/images/monsters/aboleth.png",
            tag: "CREATURE",
            description: `${monster.size} ${monster.type}. ${monster.alignment}.`,
            info1: "HIT POINTS",
            value1: monster.hit_points,
            info2: "ARMOR CLASS",
            value2: monster.armor_class?.[0]?.value,
          },
          {
            name: spell.name,
            category: "Spells",
            icon: "✨",
            tag: "SPELL",
            description: spell.desc?.[0],
            info1: "RANGE",
            value1: spell.range,
            info2: "DAMAGE",
            value2: spell.damage?.damage_type?.name || "Fire",
          },
          {
            name: characterClass.name,
            category: "Classes",
            icon: "🌙",
            tag: "CLASS",
            description: `A character class with a ${characterClass.hit_die} hit die.`,
            info1: "HIT DIE",
            value1: `d${characterClass.hit_die}`,
            info2: "SAVING THROWS",
            value2: characterClass.saving_throws?.map((item) => item.name).join(", "),
          },
          {
            name: equipment.name,
            category: "Gear",
            icon: "🎒",
            tag: "ADVENTURING GEAR",
            description: "An adventuring item from the D&D equipment compendium.",
            info1: "WEIGHT",
            value1: `${equipment.weight} lb`,
            info2: "CATEGORY",
            value2: equipment.equipment_category?.name,
          },
        ]);
      } catch (err) {
        console.log(err);
        setError("API ma'lumotlarini yuklashda xatolik!");
      } finally {
        setLoading(false);
      }
    }

    getData();
  }, []);

  const categories = [
    {
      name: "Monsters",
      count: counts.monsters,
      icon: "🐉",
      image: "https://www.dnd5eapi.co/api/2014/images/monsters/aboleth.png",
      label: "BESTIARY",
      color: "from-orange-950 to-red-950",
      description: "From ancient dragons to mysterious creatures, explore the bestiary.",
    },
    {
      name: "Spells",
      count: counts.spells,
      icon: "✨",
      label: "ARCANA",
      color: "from-blue-950 to-purple-950",
      description: "Arcane incantations, divine miracles, and powerful magic.",
    },
    {
      name: "Classes",
      count: counts.classes,
      icon: "🛡️",
      label: "ARCHETYPES",
      color: "from-purple-950 to-indigo-950",
      description: "Fighters, Wizards, Rogues, and many other character classes.",
    },
    {
      name: "Equipment",
      count: counts.gear,
      icon: "🎒",
      label: "ADVENTURING GEAR",
      color: "from-cyan-950 to-blue-950",
      description: "Explore adventuring equipment and useful items.",
    },
  ];

  const tabs = ["All Tomes", "Monsters", "Spells", "Classes", "Gear"];

  const filteredDiscoveries = discoveries.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesTab =
      activeTab === "All Tomes" || item.category === activeTab;

    return matchesSearch && matchesTab;
  });

  return (
    <div className="min-h-screen bg-[#0b0915] text-white">
      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-[650px] flex items-center justify-center px-5 py-16 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${fant})`,
        }}
      >
        <div className="absolute inset-0 bg-[#10091f]/50"></div>

        <div className="relative z-10 w-full max-w-5xl text-center">
          <div className="inline-block bg-[#17131f]/90 border border-yellow-500/30 rounded-full px-5 py-2 text-[10px] tracking-[2px] text-yellow-300 mb-6">
            ● GRAND ARCANA • CODEX V | 5e SRD Compendium
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-[#f5efff] mb-5 drop-shadow-2xl">
            Discover the World of Fantasy
          </h1>

          <p className="text-gray-200 text-sm md:text-lg leading-7 max-w-2xl mx-auto">
            Explore legendary creatures, ancient spells, powerful weapons,
            and the solemn secrets of a magical world etched in timeless stone.
          </p>

          {/* HERO SEARCH */}
          <div className="flex items-center gap-2 bg-[#100e18]/95 border border-white/10 rounded-xl p-3 mt-10 max-w-4xl mx-auto shadow-2xl">
            <span className="text-yellow-400 text-2xl px-2">♧</span>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none flex-1 min-w-0 text-xs md:text-base text-white placeholder:text-gray-400"
              placeholder="Search spells, monsters, magic items, or classes..."
            />

            <button
              onClick={() => {
                document.getElementById("favorites")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="bg-[#edc477] hover:bg-yellow-300 text-black rounded-lg px-4 py-3 text-sm font-semibold transition"
            >
              Query →
            </button>
          </div>

          {/* HERO BUTTONS */}
          <div className="flex flex-wrap justify-center gap-4 mt-7">
            <Link
              to="/explore"
              className="bg-[#edc477] hover:bg-yellow-300 text-black font-semibold rounded-lg px-7 py-4 shadow-xl transition"
            >
              Explore Encyclopedia ♧
            </Link>

            <button
              onClick={() =>
                document.getElementById("favorites")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="bg-[#211e2d]/95 hover:bg-[#383248] border border-white/10 text-white rounded-lg px-7 py-4 transition"
            >
              Browse Discoveries ⊙
            </button>
          </div>

          {/* STATISTICS */}
          <div className="mt-20">
            <div className="flex items-center justify-center gap-5 mb-4">
              <div className="h-px w-12 bg-gray-400/50"></div>

              <p className="text-gray-300 text-xs tracking-[2px]">
                ARCHIVED TOMES & REGISTERS
              </p>

              <div className="h-px w-12 bg-gray-400/50"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {stats.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#191622]/95 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-200 shadow-xl hover:border-yellow-400/50 transition"
                >
                  {item[0]} {item[1]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COMPENDIUMS */}
      <main className="max-w-[1500px] mx-auto px-4 md:px-8 py-10">
        <section id="explore">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-7">
            <div>
              <p className="text-yellow-400 text-[10px] tracking-widest mb-2">
                ◉ PRIMARY TOMES
              </p>

              <h2 className="text-3xl font-serif">Featured Compendiums</h2>
            </div>

            <p className="text-gray-400 text-xs leading-5 max-w-xs">
              Structured archives systematically maintained according
              to fifth edition arcana, verified for tabletop masters
              and scholars alike.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((item, index) => (
              <div
                key={index}
                className="bg-[#202024] rounded-lg overflow-hidden border border-white/5 hover:border-yellow-500/40 transition group"
              >
                <div
                  className={`h-36 bg-gradient-to-br ${item.color} flex items-center justify-center relative overflow-hidden`}
                >
                  <span className="absolute top-3 left-3 text-[9px] bg-black/70 px-2 py-1 rounded text-yellow-300 tracking-wider z-10">
                    {item.label}
                  </span>

                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                  ) : (
                    <span className="text-7xl relative group-hover:scale-110 transition duration-500">
                      {item.icon}
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="text-xl font-serif mb-2">{item.name}</h3>

                  <p className="text-gray-400 text-xs leading-5 min-h-10">
                    {item.description}
                  </p>

                  <div className="flex justify-between items-center mt-5">
                    <span className="text-[10px] text-gray-500">
                      {loading ? "Loading..." : `${item.count} Entries`}
                    </span>

                    <button
                      onClick={() =>
                        setActiveTab(
                          item.name === "Equipment" ? "Gear" : item.name
                        )
                      }
                      className="text-yellow-400 text-xs hover:text-yellow-200"
                    >
                      Explore Category →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* POPULAR DISCOVERIES */}
        <section id="favorites" className="mt-12 border-t border-white/5 pt-7">
          <div className="flex flex-col lg:flex-row justify-between gap-5 mb-6">
            <div>
              <p className="text-yellow-400 text-[10px] tracking-widest mb-2">
                ◉ SANCTUM CURIATIONS
              </p>

              <h2 className="text-3xl font-serif">Popular Discoveries</h2>
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search discoveries..."
                className="bg-[#202024] border border-white/10 rounded-md px-3 py-2 text-xs outline-none focus:border-yellow-500 w-full sm:w-44"
              />

              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[10px] px-3 py-2 rounded transition ${
                    activeTab === tab
                      ? "bg-[#edc477] text-black"
                      : "bg-[#202024] text-gray-300 hover:bg-[#333]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {loading && (
            <p className="text-center text-yellow-400 py-10">
              Loading Fantasy Encyclopedia...
            </p>
          )}

          {error && (
            <p className="text-center text-red-400 py-10">{error}</p>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredDiscoveries.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#202024] border border-white/5 rounded-lg overflow-hidden hover:border-yellow-500/40 transition"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-36 object-cover"
                    />
                  )}

                  <div className="p-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[9px] tracking-wider bg-[#42302a] text-yellow-200 px-2 py-1 rounded">
                        {item.tag}
                      </span>

                      <span className="text-yellow-400 text-xl">
                        {item.icon}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl mb-2">{item.name}</h3>

                    <p className="text-gray-400 text-xs leading-5 h-16 overflow-hidden">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mt-4">
                      <div className="bg-[#151518] p-3 rounded text-center">
                        <p className="text-gray-500 text-[9px] uppercase">
                          {item.info1}
                        </p>

                        <p className="text-yellow-300 text-xs mt-1">
                          {item.value1 || "-"}
                        </p>
                      </div>

                      <div className="bg-[#151518] p-3 rounded text-center">
                        <p className="text-gray-500 text-[9px] uppercase">
                          {item.info2}
                        </p>

                        <p className="text-yellow-300 text-xs mt-1">
                          {item.value2 || "-"}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center border-t border-white/10 mt-4 pt-3">
                      <span className="text-[10px] text-gray-500">
                        ● 5e SRD Compatible
                      </span>

                      <Link
                        to="/explore"
                        className="text-yellow-400 text-xs hover:underline"
                      >
                        API Data ↗
                      </Link>
                    </div>
                  </div>
                </div>
              ))}

              {filteredDiscoveries.length === 0 && (
                <p className="text-gray-400 col-span-full text-center py-10">
                  No discoveries found.
                </p>
              )}
            </div>
          )}
        </section>

        {/* BOTTOM BANNER */}
        <section className="mt-12 bg-gradient-to-r from-[#242428] to-[#1d1d22] border border-white/5 rounded-lg p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-[9px] bg-[#d9b56b] text-black px-2 py-1 rounded">
              TABLETOP COMPANION
            </span>

            <h2 className="text-2xl md:text-3xl font-serif mt-4">
              Unbind the Open Gaming Lore
            </h2>

            <p className="text-gray-400 text-xs leading-5 max-w-lg mt-2">
              Complete spellbooks, character classes, and adventuring
              equipment cataloged according to the Open Gaming License.
              Access anytime during your campaign sessions.
            </p>
          </div>

          <Link
            to="/explore"
            className="bg-[#edc477] hover:bg-yellow-300 text-black text-xs font-semibold px-6 py-3 rounded transition whitespace-nowrap"
          >
            Explore All {counts.monsters}+ Monsters →
          </Link>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 mt-8 px-5 md:px-8 py-7">
        <div className="max-w-[1500px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div>
              <h2 className="font-serif text-xl">Fantasy Encyclopedia</h2>

              <p className="text-gray-500 text-[10px] mt-2">
                The solemn illuminated compendium of realms,
                relics, and esoteric arcana.
              </p>
            </div>

            <div className="flex flex-wrap gap-5 text-[10px] text-gray-400">
              <Link to="/explore" className="hover:text-yellow-400">MONSTERS</Link>
              <span>✦</span>
              <Link to="/explore" className="hover:text-yellow-400">SPELLS</Link>
              <span>✦</span>
              <Link to="/explore" className="hover:text-yellow-400">CLASSES</Link>
              <span>✦</span>
              <Link to="/explore" className="hover:text-yellow-400">RACES</Link>
              <span>✦</span>
              <Link to="/explore" className="hover:text-yellow-400">EQUIPMENT</Link>
            </div>
          </div>

          <div className="border-t border-white/5 mt-6 pt-4 flex flex-col sm:flex-row justify-between gap-2 text-[10px] text-gray-500">
            <p>
              Powered by D&amp;D 5e Open API (
              <a
                href="https://www.dnd5eapi.co/"
                target="_blank"
                rel="noreferrer"
                className="text-yellow-400"
              >
                dnd5eapi.co
              </a>
              )
            </p>

            <p>© 2026 Fantasy Encyclopedia. Archival open-gaming reference.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;