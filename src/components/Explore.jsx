import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

const API_ROOT = "https://www.dnd5eapi.co";
const API = `${API_ROOT}/api/2014`;
const PAGE_SIZE = 8;

const CATEGORIES = [
  { key: "monsters", label: "Monsters", path: "monsters", icon: "🐉", tag: "MONSTER", color: "bg-red-600 text-white", action: "Inspect Codex" },
  { key: "spells", label: "Spells", path: "spells", icon: "✨", tag: "SPELL", color: "bg-purple-600 text-white", action: "Cast Rite" },
  { key: "classes", label: "Classes", path: "classes", icon: "📖", tag: "CLASS", color: "bg-[#edc477] text-black", action: "Study Class" },
  { key: "races", label: "Races", path: "races", icon: "🧝", tag: "RACE", color: "bg-emerald-600 text-white", action: "View Lineage" },
  { key: "equipment", label: "Equipment", path: "equipment", icon: "⚔️", tag: "EQUIPMENT", color: "bg-orange-600 text-white", action: "Examine Relic" },
  { key: "magic-items", label: "Magic Items", path: "magic-items", icon: "🎒", tag: "MAGIC ITEM", color: "bg-fuchsia-700 text-white", action: "Examine Item" },
  { key: "feats", label: "Feats", path: "feats", icon: "🏅", tag: "FEAT", color: "bg-sky-700 text-white", action: "Read Feat" },
];

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

const TIERS = [
  { value: "low", label: "Low (CR 0–4 · Lv 0–3)", cr: [0, 0.125, 0.25, 0.5, 1, 2, 3, 4], levels: [0, 1, 2, 3] },
  { value: "mid", label: "Mid (CR 5–10 · Lv 4–6)", cr: range(5, 10), levels: [4, 5, 6] },
  { value: "high", label: "High (CR 11–20 · Lv 7–9)", cr: range(11, 20), levels: [7, 8, 9] },
  { value: "legendary", label: "Legendary (CR 21–30)", cr: range(21, 30), levels: [] },
];

const SCHOOLS = [
  "abjuration",
  "conjuration",
  "divination",
  "enchantment",
  "evocation",
  "illusion",
  "necromancy",
  "transmutation",
];

const SORTS = [
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
  { value: "category", label: "Category" },
];

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const lvl = (n) =>
  n === 0 ? "CANTRIP" : `${n}${n === 1 ? "ST" : n === 2 ? "ND" : n === 3 ? "RD" : "TH"} LEVEL`;

async function fetchIndexes(path, param, values) {
  const out = new Set();
  await Promise.all(
    values.map(async (v) => {
      const res = await fetch(`${API}/${path}?${param}=${v}`);
      if (!res.ok) throw new Error(path);
      const json = await res.json();
      json.results.forEach((x) => out.add(x.index));
    })
  );
  return out;
}

function describe(key, d) {
  if (!d || d.__error) return null;

  switch (key) {
    case "monsters": {
      const speed = d.speed
        ? Object.entries(d.speed)
            .filter(([k]) => k !== "hover")
            .slice(0, 2)
            .map(([k, v]) => (k === "walk" ? v : `${cap(k)} ${v}`))
            .join(", ")
        : "-";
      const desc = `${d.size} ${d.type}, ${d.alignment}. Challenge rating ${d.challenge_rating}.`;
      return {
        tagExtra: `CR ${d.challenge_rating}`,
        subtitle: `${d.size} ${d.type}`,
        badge: `AC ${d.armor_class?.[0]?.value ?? "-"}`,
        image: d.image ? `${API_ROOT}${d.image}` : null,
        desc,
        stats: [["HIT POINTS", d.hit_points], ["SPEED", speed]],
        meta: d.legendary_actions?.length
          ? `Legendary Actions (${d.legendary_actions.length})`
          : "SRD Monster Manual",
        full: [desc, d.actions?.length ? `Actions: ${d.actions.map((a) => a.name).join(", ")}` : null],
      };
    }

    case "spells":
      return {
        tagExtra: lvl(d.level),
        subtitle: d.school?.name,
        badge: d.damage?.damage_type?.name || null,
        desc: d.desc?.[0],
        stats: [["RANGE", d.range], ["COMPONENTS", d.components?.join(", ")]],
        meta: `Action: ${d.casting_time}`,
        full: [...(d.desc || []), ...(d.higher_level || [])],
      };

    case "classes": {
      const desc = `${d.name}: d${d.hit_die} hit die, ${
        d.spellcasting
          ? `spellcasting with ${d.spellcasting.spellcasting_ability?.name}`
          : "a martial, non-spellcasting archetype"
      }.`;
      return {
        tagExtra: d.spellcasting ? "CASTER" : "MARTIAL",
        subtitle: "Character Class",
        badge: `d${d.hit_die}`,
        desc,
        stats: [["HIT DIE", `d${d.hit_die}`], ["SAVES", d.saving_throws?.map((s) => s.name).join(", ")]],
        meta: `${d.subclasses?.length || 0} Archetype(s)`,
        full: [desc],
      };
    }

    case "races":
      return {
        tagExtra: d.subraces?.[0]?.name,
        subtitle: "Lineage",
        badge: null,
        desc: d.age,
        stats: [["SPEED", `${d.speed} ft`], ["SIZE", d.size]],
        meta: d.ability_bonuses?.map((b) => `${b.ability_score.name} +${b.bonus}`).join(", "),
        full: [d.age, d.alignment, d.size_description, d.language_desc].filter(Boolean),
      };

    case "equipment": {
      const sub = d.weapon_category || d.gear_category?.name || d.armor_category || d.equipment_category?.name;
      const desc = d.desc?.[0] || [d.weapon_category, d.gear_category?.name, d.armor_category].filter(Boolean).join(" · ") || d.equipment_category?.name;
      return {
        tagExtra: d.equipment_category?.name,
        subtitle: sub,
        badge: d.damage
          ? `${d.damage.damage_dice} ${d.damage.damage_type?.name || ""}`
          : d.armor_class
          ? `AC ${d.armor_class.base}`
          : null,
        desc,
        stats: [
          ["COST", d.cost ? `${d.cost.quantity} ${d.cost.unit}` : "-"],
          ["WEIGHT", d.weight != null ? `${d.weight} lb` : "-"],
        ],
        meta: d.equipment_category?.name,
        full: d.desc?.length ? d.desc : [desc],
      };
    }

    case "magic-items":
      return {
        tagExtra: d.rarity?.name,
        subtitle: d.equipment_category?.name,
        badge: null,
        desc: d.desc?.[1] || d.desc?.[0],
        stats: [["RARITY", d.rarity?.name], ["CATEGORY", d.equipment_category?.name]],
        meta: "Magic item",
        full: d.desc || [],
      };

    case "feats":
      return {
        tagExtra: null,
        subtitle: "Feat",
        badge: null,
        desc: d.desc?.[0],
        stats: [
          [
            "PREREQUISITE",
            d.prerequisites?.map((p) => `${p.ability_score?.name} ${p.minimum_score}`).join(", ") || "None",
          ],
          ["TYPE", "Feat"],
        ],
        meta: "5e SRD",
        full: d.desc || [],
      };

    default:
      return null;
  }
}

function pageList(page, total) {
  const set = new Set([1, total, page - 1, page, page + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

function Card({ item, data, inDeck, onToggle, onOpen, listView }) {
  const cat = CATEGORIES.find((c) => c.key === item.cat);
  const info = describe(item.cat, data);
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = info?.image && !imgFailed;

  return (
    <article
      className={`group flex bg-[#14141a] border border-white/10 rounded-xl overflow-hidden hover:border-[#edc477]/50 transition ${
        listView ? "flex-col sm:flex-row" : "flex-col"
      }`}
    >
      <div
        className={`relative flex items-center justify-center bg-gradient-to-br from-[#1d1830] to-[#0f0d18] overflow-hidden ${
          listView ? "h-36 sm:h-auto sm:w-52 shrink-0" : "h-36"
        }`}
      >
        {showImage ? (
          <img
            src={info.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        ) : (
          <div className="w-14 h-14 rounded-lg border border-[#edc477]/40 bg-black/30 flex items-center justify-center text-2xl">
            {cat.icon}
          </div>
        )}

        <span className={`absolute top-3 left-3 text-[9px] font-semibold tracking-wider px-2 py-1 rounded ${cat.color}`}>
          {cat.tag}
          {info?.tagExtra ? ` • ${String(info.tagExtra).toUpperCase()}` : ""}
        </span>

        <button
          onClick={() => onToggle(item)}
          title={inDeck ? "Remove from deck" : "Add to deck"}
          className={`absolute top-3 right-3 w-7 h-7 rounded-md text-sm flex items-center justify-center border transition ${
            inDeck
              ? "bg-[#edc477] text-black border-[#edc477]"
              : "bg-black/50 text-gray-200 border-white/10 hover:border-[#edc477]/60"
          }`}
        >
          {inDeck ? "★" : "☆"}
        </button>

        {info?.badge && (
          <span className="absolute bottom-2 right-3 text-xs font-semibold text-[#edc477] bg-black/60 px-2 py-0.5 rounded">
            {info.badge}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4">
        <p className="text-[10px] tracking-wider text-[#edc477] uppercase h-4 truncate">
          {info?.subtitle || (data?.__error ? "Unavailable" : "Loading…")}
        </p>

        <h3 className="font-serif text-xl mt-1 mb-2 leading-snug">{item.name}</h3>

        <p className="text-gray-400 text-xs leading-5 h-[60px] overflow-hidden">
          {data?.__error
            ? "Bu yozuv ma'lumotlarini yuklab bo'lmadi."
            : info
            ? info.desc || "No description recorded in the archive."
            : "Consulting the archive…"}
        </p>

        <div className="grid grid-cols-2 gap-2 mt-4">
          {(info?.stats || [["—", "…"], ["—", "…"]]).map(([label, value], i) => (
            <div key={i} className="bg-[#0d0d12] border border-white/5 rounded-lg p-2.5 text-center">
              <p className="text-gray-500 text-[9px] tracking-wider uppercase">{label}</p>
              <p className="text-gray-100 text-xs mt-1 truncate" title={String(value ?? "-")}>
                {value ?? "-"}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-white/10 mt-4 pt-3 mt-auto">
          <span className="text-[10px] text-gray-500 truncate">{info?.meta || "5e SRD"}</span>
          <button
            onClick={() => onOpen(item)}
            className="text-[#edc477] hover:text-yellow-200 text-xs font-semibold whitespace-nowrap transition"
          >
            {cat.action} →
          </button>
        </div>
      </div>
    </article>
  );
}

function Explore() {
  const [lists, setLists] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [details, setDetails] = useState({});

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [tier, setTier] = useState("all");
  const [school, setSchool] = useState("all");
  const [sort, setSort] = useState("name-asc");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);

  const [allowed, setAllowed] = useState(null);
  const [filtering, setFiltering] = useState(false);

  const [deck, setDeck] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("fantasy-deck")) || [];
    } catch {
      return [];
    }
  });
  const [flash, setFlash] = useState("");
  const [opened, setOpened] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const responses = await Promise.all(
          CATEGORIES.map((c) =>
            fetch(`${API}/${c.path}`).then((r) => {
              if (!r.ok) throw new Error(c.path);
              return r.json();
            })
          )
        );
        if (cancelled) return;
        const next = {};
        CATEGORIES.forEach((c, i) => {
          next[c.key] = responses[i].results;
        });
        setLists(next);
      } catch (err) {
        console.log(err);
        if (!cancelled) setError("API ma'lumotlarini yuklashda xatolik!");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (tier === "all" && school === "all") {
      setAllowed(null);
      return;
    }

    let cancelled = false;
    setFiltering(true);

    (async () => {
      try {
        let keys = null;

        if (tier !== "all") {
          const t = TIERS.find((x) => x.value === tier);
          const [m, s] = await Promise.all([
            fetchIndexes("monsters", "challenge_rating", t.cr),
            fetchIndexes("spells", "level", t.levels),
          ]);
          keys = new Set([
            ...[...m].map((i) => `monsters:${i}`),
            ...[...s].map((i) => `spells:${i}`),
          ]);
        }

        if (school !== "all") {
          const sc = await fetchIndexes("spells", "school", [school]);
          const sk = [...sc].map((i) => `spells:${i}`);
          keys = keys ? new Set(sk.filter((k) => keys.has(k))) : new Set(sk);
        }

        if (!cancelled) setAllowed(keys);
      } catch (err) {
        console.log(err);
        if (!cancelled) setAllowed(new Set());
      } finally {
        if (!cancelled) setFiltering(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [tier, school]);

  const allItems = useMemo(
    () =>
      CATEGORIES.flatMap((c) =>
        (lists[c.key] || []).map((r) => ({
          id: `${c.key}:${r.index}`,
          cat: c.key,
          index: r.index,
          name: r.name,
          url: r.url,
        }))
      ),
    [lists]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const out = allItems.filter(
      (it) =>
        (category === "all" || it.cat === category) &&
        (!allowed || allowed.has(it.id)) &&
        (!q || it.name.toLowerCase().includes(q))
    );

    out.sort((a, b) => {
      if (sort === "name-desc") return b.name.localeCompare(a.name);
      if (sort === "category") return a.cat.localeCompare(b.cat) || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });

    return out;
  }, [allItems, category, allowed, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const pageItems = useMemo(
    () => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filtered, page]
  );

  useEffect(() => {
    setPage(1);
  }, [search, category, tier, school, sort]);

  useEffect(() => {
    const missing = pageItems.filter((it) => !details[it.id]);
    if (!missing.length) return;

    let cancelled = false;

    missing.forEach(async (it) => {
      try {
        const res = await fetch(`${API_ROOT}${it.url}`);
        if (!res.ok) throw new Error(it.url);
        const data = await res.json();
        if (!cancelled) setDetails((prev) => ({ ...prev, [it.id]: data }));
      } catch {
        if (!cancelled) setDetails((prev) => ({ ...prev, [it.id]: { __error: true } }));
      }
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageItems]);

  const counts = useMemo(() => {
    const c = {};
    CATEGORIES.forEach((cat) => {
      c[cat.key] = lists[cat.key]?.length || 0;
    });
    return c;
  }, [lists]);

  const total = allItems.length;
  const isFiltered = search || category !== "all" || tier !== "all" || school !== "all" || sort !== "name-asc";

  function resetFilters() {
    setSearch("");
    setCategory("all");
    setTier("all");
    setSchool("all");
    setSort("name-asc");
  }

  function toggleDeck(item) {
    setDeck((prev) =>
      prev.some((d) => d.id === item.id)
        ? prev.filter((d) => d.id !== item.id)
        : [...prev, { id: item.id, cat: item.cat, name: item.name, url: item.url }]
    );
  }

  function saveDeck() {
    try {
      localStorage.setItem("fantasy-deck", JSON.stringify(deck));
      setFlash(`Deck saved (${deck.length})`);
    } catch {
      setFlash("Could not save deck");
    }
    setTimeout(() => setFlash(""), 2000);
  }

  function exportJSON() {
    const payload = deck.length
      ? deck.map((d) => ({ ...d, url: `${API_ROOT}${d.url}` }))
      : filtered.map((d) => ({ id: d.id, cat: d.cat, name: d.name, url: `${API_ROOT}${d.url}` }));

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = deck.length ? "fantasy-deck.json" : "fantasy-archive.json";
    a.click();
    URL.revokeObjectURL(href);
  }

  const openedInfo = opened ? describe(opened.cat, details[opened.id]) : null;
  const openedCat = opened ? CATEGORIES.find((c) => c.key === opened.cat) : null;

  const selectClass =
    "w-full bg-[#0d0d12] border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:border-[#edc477]/60";

  return (
    <div className="min-h-screen bg-[#0c0c10] text-white">
      <main className="max-w-[1200px] mx-auto px-5 md:px-8 py-8">
        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="inline-block text-[10px] tracking-[2px] text-yellow-300 mb-3">
              ◆ ESOTERIC COMPENDIUM CODEX • VOL. IV{" "}
              <span className="text-gray-400 tracking-normal ml-2">| System Reference Document 5.1</span>
            </p>

            <h2 className="text-4xl md:text-5xl font-serif font-bold">Grand Archive & Encyclopedia</h2>

            <p className="text-gray-400 text-sm leading-6 mt-3">
              Search and filter across all 5e codex entries from apocalyptic monstrosities to ancient
              evocation rites and wondrous relics.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="flex items-center gap-2 text-[10px] tracking-wider text-gray-300 bg-[#14141a] border border-white/10 rounded-full px-3 py-2">
              <span className={`w-2 h-2 rounded-full ${error ? "bg-red-500" : "bg-cyan-400"}`}></span>
              {error ? "API OFFLINE" : "CONNECTED TO D&D 5E API V1"}
            </span>

            <button
              onClick={resetFilters}
              className="text-xs bg-[#14141a] hover:bg-[#1e1e26] border border-white/10 rounded-lg px-3 py-2 transition"
            >
              ↻ Reset Filters
            </button>
          </div>
        </header>

        {/* FILTER PANEL */}
        <section className="mt-8 bg-[#111116] border border-white/10 rounded-2xl p-4 md:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 flex-1 bg-[#0b0b0f] border border-white/10 rounded-xl px-3 py-2.5 focus-within:border-[#edc477]/60">
              <span className="text-gray-500">🔍</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Escape" && setSearch("")}
                placeholder="Search by name, spell school, monster type, or keywords (e.g. 'Dragon', 'Evocation', 'Slashing')..."
                className="flex-1 min-w-0 bg-transparent outline-none text-xs md:text-sm placeholder:text-gray-500"
              />
              <kbd className="text-[9px] text-gray-500 border border-white/10 rounded px-1.5 py-0.5">ESC</kbd>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-gray-400">
              <span>
                <span className="text-[#edc477]">♦</span> of {total.toLocaleString()} entries recorded
              </span>

              <div className="flex border border-white/10 rounded-lg overflow-hidden">
                <button
                  onClick={() => setView("grid")}
                  className={`px-2.5 py-1.5 ${view === "grid" ? "bg-[#edc477] text-black" : "bg-[#0b0b0f] text-gray-300"}`}
                  title="Grid view"
                >
                  ▦
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`px-2.5 py-1.5 ${view === "list" ? "bg-[#edc477] text-black" : "bg-[#0b0b0f] text-gray-300"}`}
                  title="List view"
                >
                  ☰
                </button>
              </div>
            </div>
          </div>

          {/* category chips */}
          <div className="mt-5">
            <p className="text-[9px] tracking-[2px] text-gray-500 mb-2">CATEGORY PHYLACTERY</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory("all")}
                className={`text-[11px] px-3 py-1.5 rounded-full border transition ${
                  category === "all"
                    ? "bg-[#edc477] text-black border-[#edc477]"
                    : "bg-[#0b0b0f] text-gray-300 border-white/10 hover:border-[#edc477]/50"
                }`}
              >
                All Categories <span className="opacity-70 ml-1">{total.toLocaleString()}</span>
              </button>

              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setCategory(c.key)}
                  className={`text-[11px] px-3 py-1.5 rounded-full border transition ${
                    category === c.key
                      ? "bg-[#edc477] text-black border-[#edc477]"
                      : "bg-[#0b0b0f] text-gray-300 border-white/10 hover:border-[#edc477]/50"
                  }`}
                >
                  {c.label} <span className="opacity-70 ml-1">{counts[c.key]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* selects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
            <label className="block">
              <span className="block text-[9px] tracking-[2px] text-gray-500 mb-1.5">CR / LEVEL TIER</span>
              <select value={tier} onChange={(e) => setTier(e.target.value)} className={selectClass}>
                <option value="all">All Tiers / Levels</option>
                {TIERS.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-[9px] tracking-[2px] text-gray-500 mb-1.5">SCHOOL OF MAGIC</span>
              <select value={school} onChange={(e) => setSchool(e.target.value)} className={selectClass}>
                <option value="all">All Disciplines</option>
                {SCHOOLS.map((s) => (
                  <option key={s} value={s}>{cap(s)}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-[9px] tracking-[2px] text-gray-500 mb-1.5">CODEX SOURCE</span>
              <select className={selectClass} defaultValue="srd">
                <option value="srd">SRD 5.1 (Standard Open Gaming)</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-[9px] tracking-[2px] text-gray-500 mb-1.5">SORTING ORDER</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>Sort by: {s.label}</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {/* ACTIVE FILTERS */}
        <div className="flex flex-wrap items-center gap-2 mt-4 text-[11px]">
          <span className="text-gray-500 mr-1">FILTERED BY:</span>

          <span className="bg-[#14141a] border border-white/10 rounded-full px-3 py-1 text-gray-300">
            Source: SRD 5.1
          </span>

          <span className="bg-[#14141a] border border-white/10 rounded-full px-3 py-1 text-gray-300">
            Category: {category === "all" ? "All Archives" : CATEGORIES.find((c) => c.key === category)?.label}
          </span>

          {tier !== "all" && (
            <span className="bg-[#14141a] border border-white/10 rounded-full px-3 py-1 text-gray-300">
              Tier: {TIERS.find((t) => t.value === tier)?.label}
            </span>
          )}

          {school !== "all" && (
            <span className="bg-[#14141a] border border-white/10 rounded-full px-3 py-1 text-gray-300">
              School: {cap(school)}
            </span>
          )}

          {search.trim() && (
            <span className="bg-[#14141a] border border-white/10 rounded-full px-3 py-1 text-gray-300">
              Search: “{search.trim()}”
            </span>
          )}

          {isFiltered && (
            <button onClick={resetFilters} className="text-[#edc477] hover:underline ml-1">
              Clear all parameters
            </button>
          )}
        </div>

        {/* RESULTS */}
        <section className="mt-6">
          {(loading || filtering) && (
            <p className="text-center text-yellow-400 py-16 text-sm">
              {loading ? "Opening the Grand Archive..." : "Applying filters..."}
            </p>
          )}

          {error && <p className="text-center text-red-400 py-16 text-sm">{error}</p>}

          {!loading && !error && !filtering && (
            <>
              {filtered.length === 0 ? (
                <p className="text-center text-gray-400 py-16 text-sm">
                  No scroll entries match these parameters.
                </p>
              ) : (
                <div
                  className={
                    view === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                      : "grid grid-cols-1 gap-4"
                  }
                >
                  {pageItems.map((item) => (
                    <Card
                      key={item.id}
                      item={item}
                      data={details[item.id]}
                      inDeck={deck.some((d) => d.id === item.id)}
                      onToggle={toggleDeck}
                      onOpen={setOpened}
                      listView={view === "list"}
                    />
                  ))}
                </div>
              )}

              {/* PAGINATION */}
              {filtered.length > 0 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 text-xs text-gray-400">
                  <p>
                    Displaying scroll entries{" "}
                    <span className="text-white">
                      {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)}
                    </span>{" "}
                    of <span className="text-white">{filtered.length.toLocaleString()}</span>
                  </p>

                  <div className="flex items-center gap-1.5">
                    <button
                      disabled={page === 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="px-3 py-1.5 rounded-md border border-white/10 disabled:opacity-30 hover:border-[#edc477]/50 transition"
                    >
                      ‹ Prev
                    </button>

                    {pageList(page, totalPages).map((n, i) =>
                      n === "…" ? (
                        <span key={`e${i}`} className="px-1 text-gray-600">…</span>
                      ) : (
                        <button
                          key={n}
                          onClick={() => setPage(n)}
                          className={`w-8 h-8 rounded-md border transition ${
                            n === page
                              ? "bg-[#edc477] text-black border-[#edc477] font-semibold"
                              : "border-white/10 hover:border-[#edc477]/50"
                          }`}
                        >
                          {n}
                        </button>
                      )
                    )}

                    <button
                      disabled={page === totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="px-3 py-1.5 rounded-md border border-white/10 disabled:opacity-30 hover:border-[#edc477]/50 transition"
                    >
                      Next ›
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        {/* CURATED BANNER */}
        <section
          id="deck"
          className="mt-12 bg-gradient-to-r from-[#17171d] to-[#121216] border border-white/10 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg border border-[#edc477]/40 flex items-center justify-center text-lg">
              📜
            </div>
            <div>
              <h3 className="font-serif text-lg">Curated by Arch-Scholars</h3>
              <p className="text-gray-500 text-[11px]">
                All stat blocks comply with the Open-Gaming License 1.0a and the SRD 5.1 standard.
                {deck.length > 0 && <span className="text-[#edc477]"> · {deck.length} in your deck</span>}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportJSON}
              className="text-xs border border-white/10 hover:border-[#edc477]/50 rounded-lg px-4 py-2 transition"
            >
              ⬇ Export JSON
            </button>
            <button
              onClick={saveDeck}
              className="text-xs bg-[#edc477] hover:bg-yellow-300 text-black font-semibold rounded-lg px-4 py-2 transition"
            >
              {flash || "Save Deck"}
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 mt-10 px-5 md:px-8 py-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div>
              <h2 className="font-serif text-xl">Fantasy Encyclopedia</h2>
              <p className="text-gray-500 text-[11px] mt-2 max-w-xs">
                The solemn illuminated compendium of realms, relics, and esoteric arcana.
              </p>
            </div>

            <div className="flex flex-wrap gap-5 text-[10px] text-gray-400 tracking-wider">
              <button onClick={() => setCategory("monsters")} className="hover:text-yellow-400">MONSTERS</button>
              <button onClick={() => setCategory("spells")} className="hover:text-yellow-400">SPELLS</button>
              <button onClick={() => setCategory("classes")} className="hover:text-yellow-400">CLASSES</button>
              <button onClick={() => setCategory("races")} className="hover:text-yellow-400">RACES</button>
              <button onClick={() => setCategory("equipment")} className="hover:text-yellow-400">EQUIPMENT</button>
            </div>
          </div>

          <div className="border-t border-white/5 mt-6 pt-4 flex flex-col sm:flex-row justify-between gap-2 text-[10px] text-gray-500">
            <p>
              Powered by the D&amp;D 5e Open API (
              <a href="https://www.dnd5eapi.co/" target="_blank" rel="noreferrer" className="text-yellow-400">
                dnd5eapi.co
              </a>
              )
            </p>
            <p>© 2026 Fantasy Encyclopedia. Archival open-gaming reference.</p>
          </div>
        </div>
      </footer>

      {/* DETAIL MODAL */}
      {opened && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setOpened(null)}
        >
          <div
            className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto bg-[#14141a] border border-white/10 rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpened(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <span className={`text-[9px] font-semibold tracking-wider px-2 py-1 rounded ${openedCat.color}`}>
              {openedCat.tag}
              {openedInfo?.tagExtra ? ` • ${String(openedInfo.tagExtra).toUpperCase()}` : ""}
            </span>

            <h3 className="font-serif text-3xl mt-3">{opened.name}</h3>
            {openedInfo?.subtitle && (
              <p className="text-[#edc477] text-xs tracking-wider uppercase mt-1">{openedInfo.subtitle}</p>
            )}

            {!openedInfo ? (
              <p className="text-gray-400 text-sm mt-5">Consulting the archive…</p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2 mt-5">
                  {openedInfo.stats.map(([label, value], i) => (
                    <div key={i} className="bg-[#0d0d12] border border-white/5 rounded-lg p-3 text-center">
                      <p className="text-gray-500 text-[9px] tracking-wider">{label}</p>
                      <p className="text-gray-100 text-sm mt-1">{value ?? "-"}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 space-y-3 text-sm text-gray-300 leading-6">
                  {openedInfo.full.filter(Boolean).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </>
            )}

            <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
              <button
                onClick={() => toggleDeck(opened)}
                className="text-xs border border-white/10 hover:border-[#edc477]/50 rounded-lg px-3 py-2 transition"
              >
                {deck.some((d) => d.id === opened.id) ? "★ In deck" : "☆ Add to deck"}
              </button>

              <a
                href={`${API_ROOT}${opened.url}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[#edc477] hover:underline"
              >
                Raw API data ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Explore;