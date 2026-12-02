import { useState } from 'react'
import EntryArtwork from './EntryArtwork'
import { Link, useNavigate } from 'react-router-dom'
import { asset, categories, popular, pathOf } from './codex'
import { useArchive } from './context'
import { Label, Icon, ButtonLink, Bookmark, Metrics, Loading } from './ui'

const captions = [
  '320+ Beasts',
  '319 Invocations',
  '12 Core Disciplines',
  '250+ Relics',
]
const discovery = [
  [
    'CR 24 • GARGANTUAN',
    'Dragon • Chaotic Evil',
    'Arrogant masters of flame whose hoards span empires. Exhales a devastating cone of fire incinerating legions in an instant.',
    [
      ['Hit points', '546'],
      ['Armor class', '22'],
    ],
  ],
  [
    '3RD-LEVEL • EVOCATION',
    'Casting Time: 1 Action • V, S, M',
    'A bright streak flashes from pointing finger to a chosen point within 150 feet, blossoming into a roaring sphere of pure flame.',
    [
      ['Range', '150 ft'],
      ['Damage', '8d6 Fire'],
    ],
  ],
  [
    'LEGENDARY • ATTUNEMENT',
    'Longsword • Sentient Heirloom',
    'Passed down through elven bloodlines. Each wielder etches a unique master rune onto its silver steel upon rightful ascension.',
    [
      ['Bonus', '+1 to +3'],
      ['Properties', 'Finesse'],
    ],
  ],
  [
    'SUBCLASS • DRUID',
    'Druid Circle • Wild Shape Specialist',
    'Fierce guardians of primeval wildlands who transform into ferocious apex predators through Combat Wild Shape and Primal Strike.',
    [
      ['Wild shape', 'Bonus Act'],
      ['Max CR', 'Level / 3'],
    ],
  ],
]
export default function Home() {
  const [q, setQ] = useState(''),
    [tab, setTab] = useState(0),
    navigate = useNavigate(),
    { find, entries, shelf } = useArchive()
  const explore = shelf.portal
    ? '/explore?category=' + shelf.portal
    : '/explore'
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="archive-badge">
            <i /> GRAND ARCANA • CODEX V <span>✦</span>
            <b>5e SRD Compendium</b>
          </div>
          <h1>Discover the World of Fantasy</h1>
          <p>
            Explore legendary creatures, ancient spells, powerful weapons,
            <br className="desktop" /> and the solemn secrets of a magical world
            etched in timeless stone.
          </p>
          <form
            className="hero-search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              navigate('/explore?q=' + encodeURIComponent(q.trim()))
            }}
          >
            <Icon file="f98ad.svg" />
            <input
              aria-label="Search spells, monsters, magic items, or classes"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search spells, monsters, magic items, or classes (e.g. Fireball, Adult Red Dragon)..."
            />
            <button className="query">
              Query <Icon file="f7b6f.svg" />
            </button>
          </form>
          <div className="hero-actions">
            <ButtonLink to={explore}>
              Explore Encyclopedia <Icon file="61ad5.svg" />
            </ButtonLink>
            <a className="btn secondary" href="#discoveries">
              Browse Discoveries <Icon file="d89b5.svg" />
            </a>
          </div>
          <div className="hero-register">
            <small>Archived Tomes &amp; Registers</small>
            <div className="pills">
              {[
                ['monsters', '320+ Monsters'],
                ['spells', '319 Spells'],
                ['classes', '12 Classes'],
                ['races', '9 Races'],
                ['magic-items', '250+ Magic Items'],
              ].map(([c, l]) => (
                <Link to={'/explore?category=' + c} key={c}>
                  <i />
                  {l}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section shaded">
        <div className="wrap">
          <div className="section-title">
            <div>
              <Label icon="c647a.svg">Primary Tomes</Label>
              <h2>Featured Compendiums</h2>
            </div>
            <p>
              Structured archives systematically maintained according to fifth
              edition arcana, verified for tabletop masters and scholars alike.
            </p>
          </div>
          <div className="quad">
            {Object.entries(categories)
              .slice(0, 4)
              .map(([c, [name, badge, img, icon, desc]], i) => (
                <article className="category-card panel" key={c}>
                  <Link
                    className={'category-visual ' + (!img ? 'shield' : '')}
                    to={'/explore?category=' + c}
                    aria-label={'Explore ' + name}
                  >
                    {img ? (
                      <img className="artwork" src={asset(img)} alt="" />
                    ) : (
                      <>
                        <img className="artwork" src="/art/classes/fighter.webp" alt=""/>
                        <div className="class-tags">
                          <span>Hit Die d12</span>
                          <span>Martial &amp; Esoteric</span>
                        </div>
                      </>
                    )}
                    <span className="plate">{badge}</span>
                  </Link>
                  <div className="category-body">
                    <div className="flex items-center justify-between">
                      <h3>{name}</h3>
                      <Icon file={icon} />
                    </div>
                    <p className="excerpt">{desc}</p>
                    <div className="category-base">
                      <small>{captions[i]}</small>
                      <Link to={'/explore?category=' + c}>
                        Explore Category <Icon file="a5e88.svg" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>
      <section className="section" id="discoveries">
        <div className="wrap">
          <div className="section-title">
            <div>
              <Label icon="6cd05.svg">Sanctum Curations</Label>
              <h2>Popular Discoveries</h2>
            </div>
            <div className="tabs">
              {['All Tomes', 'Mythic', 'Evocations', 'Armaments'].map(
                (l, i) => (
                  <button
                    aria-pressed={tab === i}
                    className={i === tab ? 'chosen' : ''}
                    key={l}
                    onClick={() => setTab(i)}
                  >
                    {l}
                  </button>
                ),
              )}
            </div>
          </div>
          {!entries.length ? (
            <Loading />
          ) : (
            <div className="quad">
              {popular.map((k, i) => {
                const x = find(k)
                if (
                  !x ||
                  (tab && ![[0, 1, 2, 3], [0, 3], [1], [2]][tab].includes(i))
                )
                  return null
                const [badge, sub, desc, pairs] = discovery[i]
                return (
                  <article className="panel discovery" key={k}>
                    <Link className="discovery-art" to={pathOf(x)}><EntryArtwork item={x}/></Link>
                    <div className="flex items-center justify-between">
                      <span className={'plate hue-' + i}>{badge}</span>
                      <Bookmark item={x} heart />
                    </div>
                    <h3>
                      <Link to={pathOf(x)}>{x.name}</Link>
                    </h3>
                    <small>{sub}</small>
                    <p>{desc}</p>
                    <Metrics pairs={pairs} />
                    <div className="card-base">
                      <small>
                        ● {x.curated ? 'Curated Lore' : '5e SRD Compatible'}
                      </small>
                      <Link to={pathOf(x)}>
                        View Codex <Icon file="50012.svg" />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="banner">
            <div>
              <span className="plate">Tabletop Companion</span>
              <h2>Unbind the Open Gaming Lore</h2>
              <p>
                Complete statblocks, spellcraft formulas, and magic item
                properties cataloged according to the Open Gaming License.
                Access anytime during your campaign sessions.
              </p>
            </div>
            <ButtonLink to="/explore?category=monsters">
              Explore All 320+ Monsters <Icon file="035df.svg" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
