import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  indexCategories,
  loadEntry,
  categories,
  featured,
  keyOf,
  kind,
  description,
  groupOf,
  exportFile,
} from './codex'
import { useArchive } from './context'
import {
  PageHead,
  EntryCard,
  Icon,
  Label,
  Loading,
  Empty,
  ButtonLink,
} from './ui'

export default function Explore() {
  const { entries, update, shelf, indexStatus, retry, rememberEntry } =
      useArchive(),
    [params, setParams] = useSearchParams()
  const [view, setView] = useState('grid')
  const requestedCategory = params.get('category')
  const category = Object.hasOwn(categories, requestedCategory)
      ? requestedCategory
      : '',
    q = params.get('q') || '',
    tier = params.get('tier') || '',
    discipline = params.get('type') || '',
    source = params.get('source') || '',
    sort = params.get('sort') || 'featured'
  const relevant = category
    ? [category === 'rule-sections' ? 'rules' : category]
    : indexCategories
  const pending = relevant.some((c) => !indexStatus[c])
  const offline = relevant.some((c) => indexStatus[c] === 'offline')
  const status = pending
    ? 'Loading API indexes…'
    : offline
      ? 'Using available archive data'
      : 'Connected to D&D 5e API'
  function change(values, replace = false) {
    const next = new URLSearchParams(params)
    next.delete('page')
    for (const [k, v] of Object.entries(values)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    setParams(next, { replace })
  }
  const domain = useMemo(
    () => entries.filter((x) => !category || x.category === category),
    [entries, category],
  )
  const disciplines = useMemo(
    () => [...new Set(domain.map(kind))].filter(Boolean).sort(),
    [domain],
  )
  const tiers = useMemo(
    () =>
      [
        ...new Set(
          domain
            .map((x) => x.challenge_rating ?? x.level)
            .filter((v) => v != null),
        ),
      ].sort((a, b) => a - b),
    [domain],
  )
  const results = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/)
    const rows = domain.filter(
      (x) =>
        (!tier || String(x.challenge_rating ?? x.level) === tier) &&
        (!discipline || kind(x) === discipline) &&
        (!source || (source === 'curated') === Boolean(x.curated)) &&
        words.every((w) =>
          (
            x.name +
            ' ' +
            kind(x) +
            ' ' +
            x.category +
            ' ' +
            description(x) +
            ' ' +
            (x.damage?.damage_type?.name || '')
          )
            .toLowerCase()
            .includes(w),
        ),
    )
    const rank = (x) => {
      const n = featured.indexOf(keyOf(x))
      return n < 0 ? 99 : n
    }
    return rows.sort((a, b) =>
      sort === 'za'
        ? b.name.localeCompare(a.name)
        : sort === 'az'
          ? a.name.localeCompare(b.name)
          : rank(a) - rank(b) || a.name.localeCompare(b.name),
    )
  }, [domain, q, tier, discipline, source, sort])
  const pages = Math.max(1, Math.ceil(results.length / 8)),
    page = Math.max(
      1,
      Math.min(pages, Number.parseInt(params.get('page'), 10) || 1),
    ),
    visible = results.slice((page - 1) * 8, page * 8)
  const saved =
    visible.length > 0 && visible.every((x) => shelf.saved.includes(keyOf(x)))
  const summaries = visible
    .filter((x) => x.summaryOnly)
    .map(keyOf)
    .join(',')
  useEffect(() => {
    if (!summaries) return
    const controller = new AbortController()
    Promise.allSettled(
      summaries.split(',').map((key) => {
        const [category, index] = key.split('/')
        return loadEntry(category, index, controller.signal)
      }),
    ).then((results) => {
      if (controller.signal.aborted) return
      for (const result of results)
        if (result.status === 'fulfilled' && result.value)
          rememberEntry(result.value)
    })
    return () => controller.abort()
  }, [summaries, rememberEntry])
  const catKeys = Object.keys(categories)
  return (
    <div className="wrap page">
      <PageHead
        label="Esoteric Compendium Codex • Vol. IV　✦　System Reference Document 5.1"
        title="Grand Archive & Encyclopedia"
        actions={
          <>
            <span className="status">
              <i />
              {status}
            </span>
            {offline && (
              <button className="btn secondary" onClick={retry}>
                Retry API connection
              </button>
            )}
            <button className="btn secondary" onClick={() => setParams({})}>
              ↻ Reset Filters
            </button>
          </>
        }
      >
        Search and filter across all 5e codex entries from apocalyptic
        monstrosities to ancient evocation rites and wondrous relics.
      </PageHead>
      <section className="panel filters">
        <div className="filter-top">
          <div className="search-field">
            <Icon file="22413.svg" />
            <input
              aria-label="Search entries"
              placeholder="Search by name, spell school, monster type, or keywords…"
              value={q}
              onChange={(e) => change({ q: e.target.value }, true)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') change({ q: '' })
              }}
            />
            <kbd>ESC</kbd>
          </div>
          <span>{results.length.toLocaleString()} entries</span>
          <div className="tabs">
            {['grid', 'list'].map((v, i) => (
              <button
                key={v}
                aria-label={v + ' view'}
                aria-pressed={v === view}
                className={view === v ? 'active' : ''}
                onClick={() => setView(v)}
              >
                <Icon file={i ? '1afbb.svg' : 'c9b70.svg'} />
              </button>
            ))}
          </div>
        </div>
        <Label>Category Phylactery</Label>
        <div className="chips">
          {['', ...catKeys].map((c) => (
            <button
              className={category === c ? 'selected' : ''}
              key={c}
              onClick={() => change({ category: c, tier: '', type: '' })}
            >
              {categories[c]?.[0] || 'All Categories'}{' '}
              <small>
                {(c ? entries.filter((x) => x.category === c) : entries).length}
              </small>
            </button>
          ))}
        </div>
        <div className="filter-selects">
          {[
            [
              'CR / Level Tier',
              tier,
              'tier',
              [
                ['', 'All Tiers / Levels'],
                ...tiers.map((t) => [t, 'CR / Level ' + t]),
              ],
            ],
            [
              'School & Rarity',
              discipline,
              'type',
              [
                ['', 'All Disciplines & Rarities'],
                ...disciplines.map((s) => [s, s]),
              ],
            ],
            [
              'Codex Source',
              source,
              'source',
              [
                ['', 'All Sources'],
                ['srd', 'SRD 5.1'],
                ['curated', 'Curated Lore'],
              ],
            ],
            [
              'Sorting Order',
              sort,
              'sort',
              [
                ['featured', 'Featured entries'],
                ['az', 'Name (A–Z)'],
                ['za', 'Name (Z–A)'],
              ],
            ],
          ].map(([l, v, k, options]) => (
            <label key={k}>
              {l}
              <select
                value={v}
                onChange={(e) => change({ [k]: e.target.value })}
              >
                {options.map(([a, b]) => (
                  <option key={a} value={a}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </section>
      <div className="filter-summary">
        <small>Filtered by</small>
        <span>{categories[category]?.[0] || 'All Archives'}</span>
        <button onClick={() => setParams({})}>Clear all parameters</button>
      </div>
      {!entries.length || (!results.length && pending) ? (
        <Loading />
      ) : results.length ? (
        <div className={view === 'grid' ? 'quad catalog' : 'entry-list'}>
          {visible.map((item) => (
            <EntryCard key={keyOf(item)} item={item} mode={view} />
          ))}
        </div>
      ) : (
        <Empty
          title={
            offline ? 'No matching entries in the available index' : undefined
          }
          text={
            offline ? 'Reconnect to load the complete API index.' : undefined
          }
        >
          <button className="btn secondary" onClick={() => setParams({})}>
            Reset filters
          </button>
        </Empty>
      )}
      {results.length > 0 && (
        <div className="pagination">
          <span>
            Displaying scroll entries {(page - 1) * 8 + 1}–
            {Math.min(page * 8, results.length)} of{' '}
            {results.length.toLocaleString()}
          </span>
          <div>
            {[
              ['‹ Prev', page - 1],
              ...[...new Set([1, page - 1, page, page + 1, pages])]
                .filter((p) => p >= 1 && p <= pages)
                .sort((a, b) => a - b)
                .map((p) => [p, p]),
              ['Next ›', page + 1],
            ].map(([l, p]) => (
              <button
                key={l}
                className={l === page ? 'selected' : ''}
                disabled={p < 1 || p > pages}
                onClick={() => {
                  change({ page: p })
                  document.querySelector('.filter-summary')?.scrollIntoView()
                }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="strip panel">
        <div>
          <h3>Curated by Arch-Scholars</h3>
          <p>Reference entries drawn from the 5e System Reference Document.</p>
        </div>
        <div className="actions">
          <button
            className="btn secondary"
            disabled={!visible.length}
            onClick={() => exportFile('codex-deck', visible)}
          >
            ↓ Export JSON
          </button>
          <button
            className="btn primary"
            disabled={saved || !visible.length}
            onClick={() =>
              update((s) => ({
                saved: [...new Set([...s.saved, ...visible.map(keyOf)])],
              }))
            }
          >
            {saved ? 'Deck Saved' : 'Save Deck'}
          </button>
        </div>
      </div>
    </div>
  )
}
export function Favorites() {
  const { entries, find, shelf, update } = useArchive(),
    [q, setQ] = useState(''),
    [cat, setCat] = useState(''),
    [preview, setPreview] = useState(false)
  const all = shelf.saved.map(find).filter(Boolean)
  const filtered = all.filter(
    (x) =>
      (!cat ||
        (cat === 'items'
          ? ['equipment', 'magic-items'].includes(x.category)
          : groupOf(x.category) === cat)) &&
      x.name.toLowerCase().includes(q.toLowerCase()),
  )
  return (
    <div className="wrap page">
      <PageHead
        label="Compendium ✦ Grimoire Archives ✦ Inscribed Reliquary"
        title={
          <>
            Saved Codex <em>&amp; Favorites</em>
          </>
        }
        actions={
          <>
            <span className="status">{all.length} items saved</span>
            <button
              className="btn secondary"
              disabled={!all.length}
              onClick={() => exportFile('grimoire-favorites', all)}
            >
              Export Collection
            </button>
            <button
              className="btn secondary"
              disabled={!all.length}
              onClick={() => {
                if (confirm('Clear all saved entries from this grimoire?'))
                  update({ saved: [] })
              }}
            >
              Clear All
            </button>
          </>
        }
      >
        Your personal grimoire of bookmarked monsters, spells, magical items,
        and lore transcribed from ancient astral vaults.
      </PageHead>
      <div className="strip">
        <div className="chips">
          {[
            ['', 'All Saved'],
            ['monsters', 'Monsters'],
            ['spells', 'Spells'],
            ['items', 'Equipment & Items'],
            ['classes', 'Classes'],
            ...Object.keys(categories)
              .filter(
                (c) =>
                  ![
                    'monsters',
                    'spells',
                    'classes',
                    'subclasses',
                    'magic-items',
                    'equipment',
                    'subraces',
                  ].includes(c) && all.some((x) => groupOf(x.category) === c),
              )
              .map((c) => [c, categories[c][0]]),
          ].map(([c, l]) => (
            <button
              className={c === cat ? 'selected' : ''}
              onClick={() => setCat(c)}
              key={c}
            >
              {l}
            </button>
          ))}
        </div>
        <input
          className="field"
          placeholder="Filter saved codex…"
          aria-label="Filter saved codex"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      {!entries.length ? (
        <Loading />
      ) : filtered.length ? (
        <div className="trio">
          {filtered.map((x) => (
            <EntryCard key={keyOf(x)} item={x} mode="favorites" />
          ))}
        </div>
      ) : (
        <Empty
          title={
            all.length
              ? 'No matching saved entries'
              : 'Your collection is waiting to be discovered.'
          }
          text="Bookmark monsters for combat encounters, spells for your spellbook, or magical items for loot tables."
        >
          <ButtonLink to="/explore">Explore Encyclopedia</ButtonLink>
        </Empty>
      )}
      {all.length > 0 && (
        <section className="panel exhibit">
          <div className="strip">
            <div>
              <Label>Archival State System</Label>
              <h3>Grimoire Empty State Experience</h3>
            </div>
            <button
              className="btn secondary"
              onClick={() => setPreview(!preview)}
            >
              {preview ? 'Close preview' : 'Simulate Clear All'}
            </button>
          </div>
          {preview && (
            <Empty
              title="Your collection is waiting to be discovered."
              text="This preview keeps your saved entries intact."
            />
          )}
        </section>
      )}
      <div className="trio info-tiles">
        <div>
          <h3>Offline Synchrony</h3>
          <p>
            Favorites persist locally inside your browser for instant table-side
            access.
          </p>
        </div>
        <div>
          <h3>Grimoire Handouts</h3>
          <p>
            Export your collection as a JSON reference for your next encounter.
          </p>
        </div>
        <div>
          <h3>Party Sharing</h3>
          <p>Open a codex entry to share its link with fellow players.</p>
        </div>
      </div>
    </div>
  )
}
