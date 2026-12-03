import { Link } from "react-router-dom";

const codexCategories = [
  {
    icon: "🐉",
    title: "Monsters",
    description:
      "Complete statblocks, challenge ratings, sensory lore, actions, and legendary behaviors.",
    tag: "BESTIARY →",
    to: "/explore",
  },
  {
    icon: "✨",
    title: "Spells",
    description:
      "Schools of magic, arcane circles, casting durations, material reagents, and ritual glyphs.",
    tag: "GRIMOIRE →",
    to: "/explore",
  },
  {
    icon: "⚔️",
    title: "Classes",
    description:
      "Level progressions, hit dice, proficiency paths, martial paths, and divine subclasses archetypes.",
    tag: "HEROICS →",
    to: "/explore",
  },
  {
    icon: "🧝",
    title: "Races & Lineages",
    description:
      "Biological traits, ancestral speeds, languages, cultural proficiencies, and inherent cantrips.",
    tag: "LINEAGE →",
    to: "/explore",
  },
  {
    icon: "🛡️",
    title: "Adventuring Gear",
    description:
      "Martial armaments, armor classifications, survival toolkits, and market valuations.",
    tag: "ARMORY →",
    to: "/explore",
  },
  {
    icon: "💎",
    title: "Magic Items",
    description:
      "Rarity hierarchies, attunement thresholds, wondrous relics, and cursed artifacts.",
    tag: "VAULT →",
    to: "/explore",
  },
  {
    icon: "🧠",
    title: "Feats & Talents",
    description:
      "Prerequisite disciplines, specialized combat maneuvers, and mind-expanding passive feats.",
    tag: "MASTERY →",
    to: "/explore",
  },
  {
    icon: "⚖️",
    title: "Rules & Mechanics",
    description:
      "Environmental hazards, combat conditions, rest economics, and esoteric damage classifications.",
    tag: "ARBITRATION →",
    to: "/explore",
  },
];

const pillars = [
  {
    badge: "ATMOSPHERE",
    icon: "🕯️",
    title: "Arcane Dark Palette",
    description:
      "Deep volcanic charcoal foundations accented by weathered stone, quiet midnight lavenders, and gleaming antique gold highlights that evoke candlelit scriptoriums without modern ocular fatigue.",
  },
  {
    badge: "TYPOGRAPHY",
    icon: "✒️",
    title: "Gravitas & Precision",
    description:
      "Pairing classical EB Garamond serif display headers for scholarly weight with modern Plus Jakarta Sans body typography to maintain pinpoint mechanical readability across phone screens and gaming laptops.",
  },
  {
    badge: "PERFORMANCE",
    icon: "⚡",
    title: "Zero Table Delays",
    description:
      "Constructed with lightweight modern standards, pre-cached search indexes, and rapid fuzzy filtering so Game Masters never interrupt session momentum during dramatic dice rolls.",
  },
];

const sampleJsonResponse = `{
  "index": "fireball",
  "name": "Fireball",
  "level": 3,
  "school": { "name": "Evocation" },
  "casting_time": "1 action",
  "range": "150 feet",
  "damage": {
    "damage_type": { "name": "Fire" },
    "damage_at_slot_level": {
      "3": "8d6"
    }
  }
}`;

function About() {
  return (
    <div className="min-h-screen bg-[#0c0b09] text-[#f3efe6] selection:bg-[#d4af37]/30 selection:text-[#f7e7a8]">
      <main className="mx-auto max-w-6xl px-6 py-14">
        <section className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/5 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
            <span>✦</span>
            <span>Archival Document · Folio IV</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-[#fbf6ea] sm:text-6xl">
            About Fantasy Encyclopedia
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#a8a090] sm:text-base">
            The premier open-source digital archive for medieval fantasy tabletop
            RPG adventurers, game masters, and lore seekers.
          </p>

          <div className="mx-auto mt-7 h-px w-32 bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent" />
        </section>

        <section className="mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
              📖 The Living Chronicle
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold leading-snug text-[#f8f2e4] sm:text-4xl">
              A solemn compendium refined for the modern table.
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#b2aa9a]">
              <p>
                Fantasy Encyclopedia is an interactive digital codex crafted to
                make table rules, bestiaries, spell grimoires, and arcane
                armaments immediately accessible, visually reverent, and
                instantaneous to reference during critical encounters.
              </p>
              <p>
                Stripping away the friction of heavy rulebooks and fragmented
                wikis, the archive bridges the solemn aesthetic of an illuminated
                gothic tome with the blistering latency of a modern
                high-density lore terminal.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-white/10 bg-[#14120f] p-4">
                <div className="font-serif text-2xl font-semibold text-[#f5ecd7]">
                  320+
                </div>
                <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[#8e8677]">
                  Monsters Cataloged
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#14120f] p-4">
                <div className="font-serif text-2xl font-semibold text-[#f5ecd7]">
                  319
                </div>
                <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[#8e8677]">
                  Indexed Spells
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#14120f] p-4">
                <div className="font-serif text-2xl font-semibold text-[#e5c158]">
                  0ms
                </div>
                <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[#8e8677]">
                  Cached Latency
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-amber-500/20 bg-[#15120e] shadow-2xl">
              <div className="flex h-72 w-full items-center justify-center bg-gradient-to-br from-[#231d15] via-[#15120e] to-[#0b0a08] sm:h-80">
                <span className="text-xs uppercase tracking-[0.2em] text-[#8d826b]">
                  Scriptorium Artwork Slot
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-[#110f0c]/95 px-4 py-3 text-xs">
                <span className="font-serif text-[#efe4cb]">
                  The Great Scriptorium
                </span>
                <span className="font-mono text-[11px] text-[#8f8675]">
                  FIG. 1.1
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
                Classification System
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#f8f2e4]">
                The Codex Categories
              </h2>
            </div>

            <p className="max-w-sm text-xs leading-relaxed text-[#968e7e] sm:text-right">
              Structured taxonomic layers covering canonical rulesets, mechanical
              dependencies, and adventuring apparatus.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {codexCategories.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#14120f] p-5 transition duration-200 hover:border-amber-400/40 hover:bg-[#191612]"
              >
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/5 text-base">
                    {item.icon}
                  </div>

                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#f5ecd7] group-hover:text-[#e5c158]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#9e9686]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d4af37]">
                  {item.tag}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-2xl border border-amber-500/20 bg-[#13110e] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
                ✦ Open Source Foundation
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#f8f2e4]">
                Powered by the D&amp;D 5e API
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#aba393]">
                Real-time structured rules data is sourced directly from the
                official{" "}
                <a
                  href="https://www.dnd5eapi.co/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#e5c158] underline decoration-amber-400/50 underline-offset-4"
                >
                  D&amp;D 5e Open API
                </a>
                . Built on the authoritative{" "}
                <strong className="font-semibold text-[#ece4d3]">
                  System Reference Document 5.1 (SRD 5.1)
                </strong>{" "}
                under the{" "}
                <strong className="font-semibold text-[#ece4d3]">
                  Creative Commons Attribution 4.0 International License (CC-BY-4.0)
                </strong>
                .
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-white/10 bg-[#191612] p-3.5">
                  <div className="text-xs font-semibold text-[#f3ead6]">
                    ⚡ REST &amp; GraphQL
                  </div>
                  <div className="mt-1 text-[11px] text-[#8f8778]">
                    High-speed endpoints
                  </div>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#191612] p-3.5">
                  <div className="text-xs font-semibold text-[#f3ead6]">
                    📜 Open SRD 5.1
                  </div>
                  <div className="mt-1 text-[11px] text-[#8f8778]">
                    CC-BY-4.0 Licensed
                  </div>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#191612] p-3.5">
                  <div className="text-xs font-semibold text-[#f3ead6]">
                    {"{ }"} Strict Schemas
                  </div>
                  <div className="mt-1 text-[11px] text-[#8f8778]">
                    Zero hallucinations
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://www.dnd5eapi.co/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-[#d4af37] px-4 py-2.5 text-xs font-semibold text-[#12100c] transition hover:bg-[#e3bf46]"
                >
                  Visit dnd5eapi.co Documentation ↗
                </a>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-white/15 bg-[#1b1814] px-4 py-2.5 text-xs font-semibold text-[#e8dfc9] transition hover:border-amber-400/40"
                >
                  &lt;/&gt; View GitHub Repository ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0a08] shadow-xl">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#171410] px-4 py-2.5 text-[11px] text-[#9e9585]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                  </div>
                  <span className="font-mono text-[10px]">
                    GET /api/spells/fireball
                  </span>
                </div>

                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#d9d0be]">
                  <code>{sampleJsonResponse}</code>
                </pre>

                <div className="flex items-center justify-between border-t border-white/10 bg-[#12100d] px-4 py-2 font-mono text-[10px] text-[#877f70]">
                  <span className="text-emerald-400">STATUS 200 OK</span>
                  <span>payload 1.4kb</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-white/10 bg-[#14120f] p-6"
            >
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
                {pillar.icon} {pillar.badge}
              </div>

              <h3 className="mt-3 font-serif text-xl font-semibold text-[#f7f0e0]">
                {pillar.title}
              </h3>

              <p className="mt-2.5 text-xs leading-relaxed text-[#a19989]">
                {pillar.description}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-16 text-center">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8d8474]">
            [ Scriptorium Dedication ]
          </div>
          <blockquote className="mx-auto mt-3 max-w-2xl font-serif text-xl italic leading-relaxed text-[#e8dec8] sm:text-2xl">
            “Knowledge preserved is power eternal; may your dice roll true and
            your lore stand steadfast.”
          </blockquote>
        </section>
      </main>

      <footer className="mt-16 border-t border-white/10 bg-[#090807]">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-serif text-base font-semibold text-[#f5ecd7]">
                Fantasy Encyclopedia
              </div>
              <p className="mt-1 text-xs text-[#8f8778]">
                The solemn illuminated compendium of realms, relics, and esoteric
                arcane.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-[11px] font-medium uppercase tracking-wider text-[#9d9586]">
              <Link to="/explore" className="hover:text-[#e5c158]">Monsters</Link>
              <span>·</span>
              <Link to="/explore" className="hover:text-[#e5c158]">Spells</Link>
              <span>·</span>
              <Link to="/explore" className="hover:text-[#e5c158]">Classes</Link>
              <span>·</span>
              <Link to="/explore" className="hover:text-[#e5c158]">Races</Link>
              <span>·</span>
              <Link to="/explore" className="hover:text-[#e5c158]">Equipment</Link>
            </div>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-2 text-[11px] text-[#7c7467] sm:flex-row">
            <div>
              Powered by the D&amp;D 5e Open API{" "}
              <a
                href="https://www.dnd5eapi.co/"
                target="_blank"
                rel="noreferrer"
                className="text-[#c5a345] underline"
              >
                dnd5eapi.co
              </a>
            </div>
            <div>
              © 2026 Fantasy Encyclopedia. Archival open-gaming reference.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About;