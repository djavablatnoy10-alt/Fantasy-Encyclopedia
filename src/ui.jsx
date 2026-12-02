import { useEffect, useRef, useState } from 'react'
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import {
  asset,
  categories,
  keyOf,
  pathOf,
  kind,
  description,
  stats,
  groupOf,
} from './codex'
import { useArchive } from './context'
import EntryArtwork from './EntryArtwork'

export function Icon({ file, ...props }) {
  return (
    <img
      className="icon"
      src={asset(file)}
      alt=""
      aria-hidden="true"
      {...props}
    />
  )
}
export function Label({ children, icon }) {
  return (
    <div className="eyebrow">
      {icon && <Icon file={icon} />}
      {children}
    </div>
  )
}
export function ButtonLink({ to, children, secondary = false }) {
  return (
    <Link className={'btn ' + (secondary ? 'secondary' : 'primary')} to={to}>
      {children}
    </Link>
  )
}
function Navigation() {
  const navigate = useNavigate()
  const { user, entries, logout } = useArchive()
  const [menu, setMenu] = useState(false),
    [query, setQuery] = useState('')
  const input = useRef(null),
    accountMenu = useRef(null)

  useEffect(() => {
    function shortcut(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        input.current?.focus()
      }
      if (e.key === 'Escape') setMenu(false)
    }
    function outside(e) {
      if (!accountMenu.current?.contains(e.target)) setMenu(false)
    }
    window.addEventListener('keydown', shortcut)
    document.addEventListener('pointerdown', outside)
    return () => {
      window.removeEventListener('keydown', shortcut)
      document.removeEventListener('pointerdown', outside)
    }
  }, [])
  return (
    <header className="topbar">
      <div className="nav-shell">
        <Link to="/" className="brand">
          Fantasy Encyclopedia
        </Link>
        <nav aria-label="Main navigation">
          {[
            ['/', 'Home'],
            ['/explore', 'Explore'],
            ['/favorites', 'Favorites'],
            ['/about', 'About'],
          ].map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-tools">
          <form
            className="nav-search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              navigate('/explore?q=' + encodeURIComponent(query.trim()))
              input.current.blur()
            }}
          >
            <Icon file="22413.svg" />
            <input
              ref={input}
              aria-label="Search the archive"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lore, spells, bestiary..."
            />
            <kbd>⌘K</kbd>
          </form>
          <div className="account-menu" ref={accountMenu}>
            <button
              aria-label="Scholar menu"
              aria-expanded={menu}
              className="avatar-btn"
              onClick={() => setMenu(!menu)}
            >
              {user ? (
                <img alt="" src={asset('5192e.jpg')} />
              ) : (
                <Icon file="484e7.svg" />
              )}
            </button>
            {menu && (
              <div className="dropdown">
                <strong>{user?.name || 'Guest Scholar'}</strong>
                {[
                  ['/dashboard', 'Dashboard'],
                  ['/profile', 'Profile'],
                  ['/settings', 'Settings'],
                  ...(!user
                    ? [
                        ['/login', 'Sign in'],
                        ['/register', 'Create account'],
                      ]
                    : []),
                ].map(([to, l]) => (
                  <Link key={to} onClick={() => setMenu(false)} to={to}>
                    {l}
                  </Link>
                ))}
                {entries.length > 0 && (
                  <button
                    onClick={() => {
                      setMenu(false)
                      navigate(
                        pathOf(
                          entries[Math.floor(Math.random() * entries.length)],
                        ),
                      )
                    }}
                  >
                    Discover Random
                  </button>
                )}
                {user && (
                  <button
                    onClick={() => {
                      logout()
                      setMenu(false)
                      navigate('/')
                    }}
                  >
                    Sign out
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
export function Shell() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <Navigation key={pathname} />
      <main>
        <Outlet />
      </main>
      <footer>
        <div className="wrap">
          <div className="footer-top">
            <div>
              <Link to="/" className="brand">
                Fantasy Encyclopedia
              </Link>
              <p>
                The solemn illuminated compendium of realms, relics, and
                esoteric arcana.
              </p>
            </div>
            <div className="footer-links">
              {['monsters', 'spells', 'classes', 'races', 'equipment'].map(
                (c) => (
                  <Link key={c} to={'/explore?category=' + c}>
                    {c}
                  </Link>
                ),
              )}
            </div>
          </div>
          <div className="footer-base">
            <span>
              Powered by the D&amp;D 5e Open API{' '}
              <a href="https://www.dnd5eapi.co/">(dnd5eapi.co)</a>
            </span>
            <span>
              © 2025 Fantasy Encyclopedia. Archival open-gaming reference.
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
export function Bookmark({ item, heart }) {
  const { shelf, toggle } = useArchive(),
    key = keyOf(item),
    saved = shelf.saved.includes(key)
  return (
    <button
      className={'bookmark ' + (saved ? 'marked' : '')}
      aria-label={
        (saved ? 'Remove ' : 'Save ') +
        item.name +
        (saved ? ' from favorites' : ' to favorites')
      }
      aria-pressed={saved}
      onClick={() => toggle(key)}
    >
      <Icon file={heart ? (saved ? '07355.svg' : '81bb5.svg') : '1010c.svg'} />
    </button>
  )
}
export function Metrics({ pairs }) {
  return (
    <div className="metrics">
      {pairs.map(([k, v]) => (
        <div key={k}>
          <small>{k}</small>
          <b>{v}</b>
        </div>
      ))}
    </div>
  )
}
export function EntryCard({ item, mode = 'explore' }) {
  const key = keyOf(item),
    isFav = mode === 'favorites'
  const { toggle } = useArchive()
  const emblem =
    {
      'monsters/lich': '79f48.svg',
      'spells/healing-word': '4dc71.svg',
      'classes/wizard': '1ce16.svg',
      'subraces/high-elf': 'b4cb7.svg',
      'magic-items/bag-of-holding': '7c55f.svg',
    }[key] || categories[item.category][3]
  const label =
    item.challenge_rating != null
      ? 'Monster • CR ' + item.challenge_rating
      : item.school
        ? 'Spell • Level ' + item.level
        : categories[item.category][1] + ' • ' + kind(item)
  return (
    <article
      className={'entry-card panel ' + (mode === 'list' ? 'list-entry' : '')}
    >
      <div className="entry-visual illustrated">
        <EntryArtwork item={item} variant={mode} emblem={emblem} />
        <span className="plate">{label}</span>
        <Bookmark item={item} />
        <span className="image-caption">{kind(item)}</span>
      </div>
      <div className="entry-body">
        <h3>
          <Link to={pathOf(item)}>{item.name}</Link>
        </h3>
        <p className="excerpt">{description(item)}</p>
        <Metrics pairs={stats(item)} />
        <div className="card-base">
          {isFav ? (
            <button onClick={() => toggle(key)}>Remove</button>
          ) : (
            <small>{item.curated ? 'Curated lore' : '5e SRD'}</small>
          )}
          <Link to={pathOf(item)}>
            {isFav
              ? 'View Details'
              : groupOf(item.category) === 'spells'
                ? 'Cast Rite'
                : 'Inspect Codex'}{' '}
            →
          </Link>
        </div>
      </div>
    </article>
  )
}
export function Empty({
  title = 'No entries found',
  text = 'Try another search or choose a different category.',
  children,
}) {
  return (
    <div className="empty panel">
      <Icon file="06361.svg" />
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  )
}
export function Loading() {
  const { loadError, retry } = useArchive()
  return (
    <div className="empty" role="status">
      {loadError ? (
        <>
          <p>The local archive could not be loaded.</p>
          <button className="btn secondary" onClick={retry}>
            Try again
          </button>
        </>
      ) : (
        'Opening the archive…'
      )}
    </div>
  )
}
export function PageHead({ label, title, children, actions }) {
  return (
    <div className="page-head">
      <div>
        <Label>{label}</Label>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
      {actions && <div className="actions">{actions}</div>}
    </div>
  )
}
