import {
  lazy,
  Suspense,
  useEffect,
  useEffectEvent,
  useMemo,
  useState,
} from 'react'
import { Link, useParams } from 'react-router-dom'
import { useArchive } from './context'
import {
  categories,
  description,
  exportFile,
  featured,
  keyOf,
  kind,
  loadEntry,
  names,
  pathOf,
  stats,
  titleCase,
} from './codex'
import { Empty, Label, Metrics, ButtonLink } from './ui'
import { ReferenceData } from './ReferenceData'
import EntryArtwork from './EntryArtwork'
const RuleText = lazy(() => import('./RuleText'))

export function NotFound() {
  return (
    <div className="wrap page">
      <Empty
        title="Page outside the archive"
        text="This page or codex entry could not be found."
      >
        <ButtonLink to="/explore">Back to Explore</ButtonLink>
      </Empty>
    </div>
  )
}
const scores = [
  'strength',
  'dexterity',
  'constitution',
  'intelligence',
  'wisdom',
  'charisma',
]
const asLines = (v) => (Array.isArray(v) ? v.filter(Boolean) : v ? [v] : [])
function FeatureList({ title, items }) {
  if (!items?.length) return null
  return (
    <section className="trait-list">
      <Label>{title}</Label>
      {items.map((f, i) => (
        <details key={f.name + i} open={i === 0}>
          <summary>{f.name}</summary>
          {asLines(f.desc).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </details>
      ))}
    </section>
  )
}
export default function Details() {
  const { category, index } = useParams()
  return (
    <Entry key={category + '/' + index} category={category} index={index} />
  )
}
function Entry({ category, index }) {
  const { entries, find, shelf, visit, toggle, rememberEntry } = useArchive(),
    key = category + '/' + index
  const [record, setRecord] = useState(null),
    [state, setState] = useState('loading'),
    [message, setMessage] = useState(''),
    [attempt, setAttempt] = useState(0)
  const recordVisit = useEffectEvent(visit)
  useEffect(() => {
    const controller = new AbortController()
    loadEntry(category, index, controller.signal)
      .then((item) => {
        if (controller.signal.aborted) return
        setRecord(item)
        setState(item ? 'ready' : 'missing')
        if (item) {
          rememberEntry(item)
          recordVisit(key)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setState('error')
      })
    return () => controller.abort()
  }, [category, index, attempt, key, rememberEntry])
  const preview = find(key)
  const x = record || (preview?.summaryOnly ? null : preview)
  const related = useMemo(() => {
    const url = '/api/2014/' + key
    return entries
      .filter(
        (item) =>
          keyOf(item) !== key &&
          Object.values(item).some((value) => {
            const refs = Array.isArray(value) ? value : [value]
            return refs.some(
              (ref) =>
                ref?.url === url ||
                ref?.proficiency?.url === url ||
                ref?.ability_score?.url === url,
            )
          }),
      )
      .slice(0, 6)
  }, [entries, key])
  if (!x && state === 'missing') return <NotFound />
  if (!x)
    return (
      <div className="wrap page">
        <div className="empty" role="status">
          {state === 'error' ? (
            <button
              className="btn secondary"
              onClick={() => setAttempt((a) => a + 1)}
            >
              Entry unavailable. Retry loading
            </button>
          ) : (
            'Opening codex entry…'
          )}
        </div>
      </div>
    )
  const dragon = key === featured[0],
    saved = shelf.saved.includes(key)
  const pairs = [
    [
      'Speed',
      typeof x.speed === 'object'
        ? Object.entries(x.speed)
            .map(([k, v]) => k + ' ' + v)
            .join(', ')
        : x.speed && x.speed + ' ft',
    ],
    ['Challenge rating', x.challenge_rating],
    ['Experience', x.xp?.toLocaleString()],
    ['Alignment', x.alignment && x.type ? x.alignment : null],
    [
      'Languages',
      Array.isArray(x.languages) ? names(x.languages) : x.languages,
    ],
    ['Damage immunities', names(x.damage_immunities)],
    [
      'Senses',
      x.senses &&
        Object.entries(x.senses)
          .map(([k, v]) => titleCase(k) + ' ' + v)
          .join(', '),
    ],
    ['School', x.school?.name],
    ['Level', x.level],
    ['Casting time', x.casting_time],
    ['Duration', x.duration],
    ['Material', x.material],
    ['Classes', names(x.classes)],
    ['Properties', names(x.properties)],
    ['Rarity', x.rarity?.name],
    [
      'Proficiencies',
      x.proficiencies
        ?.map((v) =>
          v.proficiency ? v.proficiency.name + ' +' + v.value : v.name,
        )
        .join(', '),
    ],
    ['Traits', names(x.traits || x.racial_traits)],
    ['Subclasses', names(x.subclasses)],
    ['Rule sections', names(x.subsections)],
  ].filter(([, v]) => v !== null && v !== undefined && v !== '')
  const lore = dragon
    ? [
        'The most covetous and arrogant of all true dragons, red dragons tirelessly seek to increase their hoards. They are vain, boastful creatures that make their lairs in mountains, volcanoes, and fiery caverns.',
        'An ancient red dragon sits at the zenith of draconic maturity. Centuries spent gathering scorched plunder grant it boundless wealth and a cunning mastery of scorched-earth tactics.',
      ]
    : asLines(x.desc || x.size_description || description(x))
  return (
    <div className="wrap page details-page">
      <div className="toolbar">
        <Link to="/explore">← Back to Explore</Link>
        <small>
          Encyclopedia　/　{categories[category][0]}　/　{x.name}
        </small>
        <div className="actions">
          <button className="btn secondary" onClick={() => toggle(key)}>
            {saved ? '★ Favorited' : '☆ Add to Favorites'}
          </button>
          <button
            className="btn secondary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href)
                setMessage('Link copied')
              } catch {
                setMessage(location.href)
              }
            }}
          >
            Share
          </button>
          <button
            className="btn primary"
            onClick={() => exportFile(x.index, x)}
          >
            Export Statblock
          </button>
        </div>
      </div>
      {message && <p role="status">{message}</p>}
      <div className="split">
        <div>
          <Label>
            {dragon
              ? 'Apex wyrm of volcanic calderas'
              : categories[category][1]}
            　✦　Codex Entry
          </Label>
          <h1>{x.name}</h1>
          <div className="chips line-tags">
            <span>
              {x.size} {kind(x)}
            </span>
            {x.challenge_rating != null && (
              <span>
                Challenge Rating {x.challenge_rating} ({x.xp?.toLocaleString()}{' '}
                XP)
              </span>
            )}
          </div>
          <figure className="detail-art">
            <EntryArtwork item={x} variant="details" />
            {dragon && (
              <figcaption>
                <Label>Primary Wyrm Archetype</Label>
                <em>
                  “Their breath is the fire of the primordial furnace, their
                  greed deeper than abyssal chasms.”
                </em>
              </figcaption>
            )}
          </figure>
          <section className="panel padded prose">
            <Label>Chronicle Vol. VII</Label>
            <h2>Compendium Lore &amp; Nature</h2>
            {['rules', 'rule-sections'].includes(category) ? (
              <Suspense fallback={<p>{lore.join('\n\n')}</p>}>
                <RuleText text={lore.join('\n\n')} />
              </Suspense>
            ) : (
              lore.map((p, i) => <p key={i}>{p}</p>)
            )}
            {asLines(x.higher_level).map((p, i) => (
              <p key={'higher' + i}>
                <b>At higher levels. </b>
                {p}
              </p>
            ))}
          </section>
          {(x.actions ||
            x.spellcasting ||
            x.special_abilities ||
            x.legendary_actions) && (
            <section className="panel padded">
              <Label>D&amp;D 5th Edition SRD</Label>
              <h2>
                {x.type ? 'Combat Arsenal & Traits' : 'Spellcasting & Features'}
              </h2>
              <FeatureList title="Special Traits" items={x.special_abilities} />
              <FeatureList title="Standard Actions" items={x.actions} />
              <FeatureList
                title="Legendary Actions"
                items={x.legendary_actions}
              />
              <FeatureList title="Spellcasting" items={x.spellcasting?.info} />
            </section>
          )}
          <ReferenceData entry={x} />
        </div>
        <aside>
          <section className="panel padded">
            <Label>{categories[category][1]} • Statblock</Label>
            <h2>{x.name}</h2>
            <p>{kind(x)}</p>
            <Metrics pairs={stats(x)} />
            {x.strength != null && (
              <>
                <Label>Ability Scores</Label>
                <div className="abilities">
                  {scores.map((s) => (
                    <div key={s}>
                      <small>{s.slice(0, 3)}</small>
                      <b>{x[s]}</b>
                    </div>
                  ))}
                </div>
              </>
            )}
            <dl>
              {pairs.map(([l, v]) => (
                <div key={l}>
                  <dt>{l}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
          {related.length > 0 && (
            <section className="panel padded">
              <Label>Cross-index</Label>
              <h3>Related Entries</h3>
              {related.map((r) => (
                <Link className="row-link" key={keyOf(r)} to={pathOf(r)}>
                  {r.name}
                  <span>→</span>
                </Link>
              ))}
            </section>
          )}
          <section className="panel padded">
            <Label>API Citation Reference</Label>
            <h3>
              {x.curated ? 'Curated Lore' : 'System Reference Document 5.1'}
            </h3>
            {x.curated ? (
              <p>An original archive entry from the design collection.</p>
            ) : (
              <>
                <p>
                  {x.offline
                    ? 'Reading the bundled SRD copy.'
                    : state === 'loading'
                      ? 'Checking live reference…'
                      : 'Live reference from the D&D 5e API.'}
                </p>
                <a
                  className="gold"
                  href={'https://www.dnd5eapi.co/api/2014/' + key}
                >
                  GET /api/2014/{key} ↗
                </a>
              </>
            )}
          </section>
        </aside>
      </div>
    </div>
  )
}
