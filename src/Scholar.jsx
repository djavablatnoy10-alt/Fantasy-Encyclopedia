import { useState } from 'react'
import EntryArtwork from './EntryArtwork'
import { Link, useNavigate } from 'react-router-dom'
import { useArchive } from './context'
import { asset, categories, exportFile, groupOf, keyOf, pathOf } from './codex'
import { Label, Icon, PageHead, ButtonLink } from './ui'

export function Auth({ register = false }) {
  const archive = useArchive(),
    navigate = useNavigate()
  const [show, setShow] = useState(false),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false),
    [help, setHelp] = useState(false)
  async function submit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget),
      pass = data.get('password')
    setError('')
    setBusy(true)
    try {
      if (register) {
        if (pass !== data.get('verify'))
          throw Error('The passphrases do not match.')
        await archive.register(data.get('name'), data.get('email'), pass)
      } else
        await archive.login(data.get('email'), pass, !!data.get('remember'))
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className={'auth-page ' + (register ? 'register' : 'login')}>
      <section className="auth-card panel">
        <div className="auth-emblem">
          <Icon file={register ? '0ae21.svg' : '3e983.svg'} />
        </div>
        <Label>{register ? 'Tome of New Initiates' : 'Tome of Access'}</Label>
        <h1>
          {register
            ? 'Inscribe Your Scholar Record'
            : 'Enter the Grand Archive'}
        </h1>
        <p>
          {register
            ? 'Create your personal sanctum to bookmark monsters, master spells, and preserve your campaign lore.'
            : 'Sign in with your scholar credentials to unlock your grimoire, personal annals, and arcane relics.'}
        </p>
        <form onSubmit={submit}>
          {register && (
            <label>
              Scholar Moniker
              <input
                name="name"
                autoComplete="nickname"
                maxLength={60}
                required
                pattern=".*\S.*"
                placeholder="e.g., Elian the Chronicler"
              />
            </label>
          )}
          <label>
            {register ? 'Astral Courier Address' : 'Scholar Email'}
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="name@arcane-realm.com"
            />
          </label>
          <label>
            Secret Passphrase
            <div className="password">
              <input
                type={show ? 'text' : 'password'}
                name="password"
                required
                minLength={register ? 8 : 1}
                pattern={register ? '.*[0-9\\W_].*' : undefined}
                title="At least 8 characters including a number or symbol"
                autoComplete={register ? 'new-password' : 'current-password'}
              />
              <button type="button" onClick={() => setShow(!show)}>
                {show ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>
          {register ? (
            <>
              <label>
                Verify Passphrase
                <input
                  type={show ? 'text' : 'password'}
                  name="verify"
                  required
                  autoComplete="new-password"
                />
              </label>
              <small>Minimum 8 characters, including a symbol or number.</small>
            </>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <label className="check">
                <input type="checkbox" name="remember" /> Remember this device
              </label>
              <button
                className="gold"
                type="button"
                onClick={() => setHelp(!help)}
              >
                Forgot passphrase?
              </button>
            </div>
          )}
          {help && (
            <p role="status">
              This profile lives on this device. A signed-in scholar can change
              their passphrase in Settings. Email recovery requires an account
              server.
            </p>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <button disabled={busy} className="btn primary">
            {busy
              ? 'Opening…'
              : register
                ? 'Inscribe Account'
                : 'Unlock Archive'}
            　→
          </button>
        </form>
        <div className="auth-divider">Local scholar archive</div>
        <Link className="btn secondary" to="/explore">
          Browse as Guest Scholar
        </Link>
        <p className="auth-foot">
          {register
            ? 'Already an initiated scholar?'
            : 'New to the Encyclopedia?'}{' '}
          <Link to={register ? '/login' : '/register'}>
            {register ? 'Enter the Grand Archive' : 'Inscribe a New Account'}
          </Link>
        </p>
      </section>
    </div>
  )
}
const sections = [
  ['credentials', 'Account Credentials'],
  ['appearance', 'Appearance & Theme'],
  ['preferences', 'Archival Preferences'],
  ['storage', 'Privacy & Local Storage'],
  ['danger', 'Danger Sanctum'],
]
export function Settings() {
  const { user, shelf, update, editAccount, logout, removeAccount } =
      useArchive(),
    navigate = useNavigate()
  const [password, setPassword] = useState(false),
    [message, setMessage] = useState('')
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget,
      f = new FormData(form)
    try {
      await editAccount(
        f.get('name'),
        f.get('email'),
        f.get('current'),
        f.get('next'),
      )
      setPassword(false)
      setMessage('Account changes saved.')
    } catch (err) {
      setMessage(err.message)
    }
  }
  return (
    <div className="wrap page">
      <PageHead
        label="Home　 /　 Sanctum Settings"
        title="Sanctum Settings & Profile Preferences"
      >
        Calibrate your archival workstation, bind grimoire visual appearances,
        and oversee your scholar credentials.
      </PageHead>
      <div className="settings-layout">
        <aside className="panel padded settings-nav">
          <img src={asset('558ab.jpg')} alt="" />
          <h3>{user?.name || 'Guest Scholar'}</h3>
          <Label>Candlekeep Scriptoria</Label>
          {sections.map(([id, l]) => (
            <a key={id} href={'#' + id}>
              {l}
            </a>
          ))}
        </aside>
        <div className="stack">
          <section id="credentials" className="panel padded">
            <Label>Codex Sanctum ID</Label>
            <h2>Account Credentials</h2>
            {user ? (
              <form className="account-form" key={user.id} onSubmit={submit}>
                <div className="form-grid">
                  <label>
                    Scholar Moniker
                    <input
                      defaultValue={user.name}
                      name="name"
                      maxLength={60}
                      required
                      pattern=".*\S.*"
                    />
                  </label>
                  <label>
                    Astral Courier Address
                    <input
                      type="email"
                      defaultValue={user.email}
                      name="email"
                      required
                    />
                  </label>
                </div>
                <button
                  type="button"
                  className="gold"
                  onClick={() => setPassword(!password)}
                >
                  Update Cipher
                </button>
                {password && (
                  <div className="form-grid">
                    <label>
                      Current Passphrase
                      <input
                        type="password"
                        autoComplete="current-password"
                        name="current"
                        required
                      />
                    </label>
                    <label>
                      New Passphrase
                      <input
                        name="next"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        pattern=".*[0-9\W_].*"
                      />
                    </label>
                  </div>
                )}
                <div className="actions">
                  <button
                    type="reset"
                    className="btn secondary"
                    onClick={() => {
                      setPassword(false)
                      setMessage('')
                    }}
                  >
                    Revert Changes
                  </button>
                  <button className="btn primary">Save Account Changes</button>
                </div>
                {message && <p role="status">{message}</p>}
              </form>
            ) : (
              <>
                <p>Sign in to edit your scholar name, email, and passphrase.</p>
                <ButtonLink to="/login">Enter the Grand Archive</ButtonLink>
              </>
            )}
          </section>
          <section id="appearance" className="panel padded">
            <Label>Runic Styler</Label>
            <h2>Appearance &amp; Codex Theme</h2>
            <p>Select the illumination style of the compendium.</p>
            <div className="theme-options">
              {[
                ['dark', 'Dark Fantasy'],
                ['light', 'Light Parchment'],
              ].map(([v, l]) => (
                <button
                  className={'theme-' + v}
                  aria-pressed={shelf.theme === v}
                  key={v}
                  onClick={() => update({ theme: v })}
                >
                  <b>{l}</b>
                  <span>{shelf.theme === v ? '◆ Active' : 'Select theme'}</span>
                </button>
              ))}
            </div>
            <h3>Manuscript Typography Scale</h3>
            <div className="chips">
              {['compact', 'standard', 'large'].map((v) => (
                <button
                  className={shelf.scale === v ? 'selected' : ''}
                  onClick={() => update({ scale: v })}
                  key={v}
                >
                  Aa　{v}
                </button>
              ))}
            </div>
          </section>
          <section id="preferences" className="panel padded">
            <Label>Workflow</Label>
            <h2>Archival Preferences</h2>
            <label>
              Initial Explore Portal
              <select
                value={shelf.portal}
                onChange={(e) => update({ portal: e.target.value })}
              >
                <option value="">All Categories</option>
                {Object.entries(categories).map(([k, [name]]) => (
                  <option key={k} value={k}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            {[
              ['effects', 'Arcane ambient glow'],
              ['density', 'Compact Statblock Density'],
            ].map(([k, l]) => (
              <label className="setting-row" key={k}>
                {l}
                <input
                  type="checkbox"
                  checked={shelf[k]}
                  onChange={(e) => update({ [k]: e.target.checked })}
                />
              </label>
            ))}
          </section>
          <section id="storage" className="panel padded">
            <Label>Device Realm</Label>
            <h2>Privacy &amp; Local Storage</h2>
            <p>
              Manage the bookmarks and recent discoveries stored in this
              browser.
            </p>
            {[
              ['recent', 'Recent Chronicle Inquiries', 'Clear Recent History'],
              ['saved', 'Local Favorited Runes', 'Purge Local Bookmarks'],
            ].map(([k, l, action]) => (
              <div className="setting-row" key={k}>
                <div>
                  <h3>{l}</h3>
                  <small>{shelf[k].length} entries</small>
                </div>
                <button
                  className="btn secondary"
                  disabled={!shelf[k].length}
                  onClick={() => {
                    if (confirm(action + '?')) update({ [k]: [] })
                  }}
                >
                  {action}
                </button>
              </div>
            ))}
          </section>
          <section id="danger" className="panel padded danger">
            <Label>Revocation</Label>
            <h2>Danger Sanctum</h2>
            {user ? (
              <div className="actions">
                <button
                  className="btn secondary"
                  onClick={() => {
                    logout()
                    navigate('/')
                  }}
                >
                  Log Out of Session
                </button>
                <button
                  className="btn destructive"
                  onClick={() => {
                    if (
                      confirm(
                        'Permanently delete this local account and its saved archive?',
                      )
                    ) {
                      removeAccount()
                      navigate('/')
                    }
                  }}
                >
                  Delete Sanctum Account
                </button>
              </div>
            ) : (
              <p>You are reading as a guest scholar.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
function ShelfRows({ items }) {
  return items.length ? (
    <div>
      {items.map((x) => (
        <Link className="row-link" key={keyOf(x)} to={pathOf(x)}>
            <span className="shelf-art"><EntryArtwork item={x}/></span>
          <span>
            <small>{categories[x.category][0]}</small>
            <b>{x.name}</b>
          </span>
          <span>Open Entry ↗</span>
        </Link>
      ))}
    </div>
  ) : (
    <p className="quiet">
      Your next discovery belongs here.{' '}
      <Link className="gold" to="/explore">
        Explore the archive →
      </Link>
    </p>
  )
}
function Counters({ pairs }) {
  return (
    <div className="quad counters">
      {pairs.map(([l, n], i) => (
        <div key={l} className="panel padded">
          <Icon
            file={['5af9a.svg', '01943.svg', '2de91.svg', '56939.svg'][i]}
          />
          <small>{l}</small>
          <h2>{n}</h2>
        </div>
      ))}
    </div>
  )
}
export function Profile() {
  const { user, shelf, update, find } = useArchive(),
    [tab, setTab] = useState('Personal Grimoire')
  const saved = shelf.saved.map(find).filter(Boolean),
    recent = shelf.recent.map(find).filter(Boolean)
  return (
    <div className="wrap page">
      <Label>Archives　/　Curators　/　Scholar Dossier</Label>
      <div className="profile-banner panel">
        <img src={asset('5192e.jpg')} alt="Scholar portrait" />
        <div>
          <Label>Scholar Record</Label>
          <h1>{user?.name || 'Guest Scholar'}</h1>
          <p>Chronicler of the Silver Citadel</p>
          <small>
            {user?.email || 'Local guest grimoire'}　•　
            {user
              ? 'Member since ' + new Date(user.joined).toLocaleDateString()
              : 'Guest access'}
          </small>
        </div>
        <div className="stack">
          <ButtonLink to={user ? '/settings' : '/register'}>
            {user && <Icon file="5ca64.svg" />}
            {user ? 'Edit Profile' : 'Inscribe Account'}
          </ButtonLink>
          <ButtonLink secondary to="/dashboard">
            Open Dashboard
          </ButtonLink>
        </div>
      </div>
      <Counters
        pairs={[
          ['Bookmarked Codices', saved.length],
          [
            'Cataloged Monsters',
            saved.filter((x) => x.category === 'monsters').length,
          ],
          [
            'Spells Inscribed',
            saved.filter((x) => x.category === 'spells').length,
          ],
          [
            'Relics Bound',
            saved.filter((x) =>
              ['equipment', 'magic-items'].includes(x.category),
            ).length,
          ],
        ]}
      />
      <div className="split">
        <div className="panel padded">
          <div className="chips">
            {['Personal Grimoire', 'Recent Inquiries', 'Table Notes'].map(
              (l) => (
                <button
                  className={tab === l ? 'selected' : ''}
                  onClick={() => setTab(l)}
                  key={l}
                >
                  {l}
                </button>
              ),
            )}
          </div>
          {tab === 'Table Notes' ? (
            <label>
              Campaign notes
              <textarea
                rows="8"
                value={shelf.notes}
                placeholder="Record a session note…"
                onChange={(e) => update({ notes: e.target.value })}
              />
            </label>
          ) : (
            <ShelfRows items={tab === 'Recent Inquiries' ? recent : saved} />
          )}
        </div>
        <aside className="stack">
          <div className="panel padded">
            <Label>Scholar Security</Label>
            <h2>Sanctum Security</h2>
            <p>{user?.email || 'Guest access'} · Local browser profile</p>
            <Link className="gold" to="/settings">
              Manage Full Sanctum Settings →
            </Link>
          </div>
          <div className="panel padded">
            <h3>Offline Grimoire Export</h3>
            <button
              className="btn secondary"
              onClick={() =>
                exportFile('personal-grimoire', {
                  entries: saved,
                  notes: shelf.notes,
                })
              }
            >
              Download JSON
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
function Compare({ monsters }) {
  const [a, setA] = useState('ancient-red-dragon'),
    [b, setB] = useState('adult-gold-dragon')
  return (
    <section id="compare" className="panel padded">
      <Label>SRD 5.1 Calibrated</Label>
      <h2>Draconic Divergence: Comparative Codex</h2>
      <div className="compare">
        {[
          [a, setA],
          [b, setB],
        ].map(([id, set], i) => {
          const x = monsters.find((x) => x.index === id)
          return (
            <div key={i}>
              <label>
                {i ? 'Second creature' : 'First creature'}
                <select value={id} onChange={(e) => set(e.target.value)}>
                  {monsters.map((m) => (
                    <option value={m.index} key={m.index}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
              {x && (
                <>
                  <h3>{x.name}</h3>
                  <dl>
                    {[
                      ['Armor class', x.armor_class?.[0]?.value],
                      ['Hit points', x.hit_points],
                      ['Challenge rating', x.challenge_rating],
                      ['Speed', x.speed.walk],
                      ['Strength', x.strength],
                      ['Dexterity', x.dexterity],
                      ['Constitution', x.constitution],
                    ].map(([l, v]) => (
                      <div key={l}>
                        <dt>{l}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
export function Dashboard() {
  const { entries, shelf, user, find, update } = useArchive(),
    navigate = useNavigate(),
    [filter, setFilter] = useState('')
  const saved = shelf.saved.map(find).filter(Boolean),
    recent = shelf.recent.map(find).filter(Boolean)
  return (
    <div className="wrap page dashboard">
      <div className="banner">
        <div>
          <Label>Grimoire Sanctum • Arcane 5e　 ✦ Aether Synced</Label>
          <h1>
            Greetings, <em>{user?.name || 'Guest Scholar'}</em>
          </h1>
          <p>
            Your personal grimoire sanctum. {saved.length} bookmarked codices
            and {recent.length} recent discoveries awaiting study.
          </p>
        </div>
        <div className="actions">
          <button
            disabled={!entries.length}
            className="btn primary"
            onClick={() =>
              navigate(
                pathOf(entries[Math.floor(Math.random() * entries.length)]),
              )
            }
          >
            ✧ Discover Something Random
          </button>
          <ButtonLink secondary to="/explore">
            Grand Codex
          </ButtonLink>
          <a className="btn secondary" href="#compare">
            Compare
          </a>
        </div>
      </div>
      <Counters
        pairs={[
          [
            'Saved Monsters',
            saved.filter((x) => x.category === 'monsters').length,
          ],
          [
            'Mastered Spells',
            saved.filter((x) => x.category === 'spells').length,
          ],
          [
            'Relics & Items',
            saved.filter((x) =>
              ['equipment', 'magic-items'].includes(x.category),
            ).length,
          ],
          ['Lore Transcriptions', shelf.notes ? 1 : 0],
        ]}
      />
      <div className="split">
        <div className="stack">
          <section>
            <div className="strip">
              <h2>Recently Viewed Discoveries</h2>
              <button
                disabled={!recent.length}
                onClick={() => update({ recent: [] })}
              >
                Clear
              </button>
            </div>
            <div className="panel padded">
              <ShelfRows items={recent.slice(0, 4)} />
            </div>
          </section>
          <section className="panel padded">
            <h2>Personal Collection &amp; Favorites</h2>
            <p>
              Carefully cataloged items, spells, and monsters preserved in your
              archive.
            </p>
            <div className="chips">
              {['', 'monsters', 'spells', 'equipment'].map((k) => (
                <button
                  className={k === filter ? 'selected' : ''}
                  key={k}
                  onClick={() => setFilter(k)}
                >
                  {categories[k]?.[0] || 'All'}
                </button>
              ))}
            </div>
            <ShelfRows
              items={saved
                .filter((x) => !filter || groupOf(x.category) === filter)
                .slice(0, 6)}
            />
            <Link className="gold" to="/favorites">
              View full collection →
            </Link>
          </section>
          <Compare
            monsters={entries.filter((x) => x.category === 'monsters')}
          />
        </div>
        <aside className="stack">
          <div className="panel padded">
            <Label>Relic of the Day</Label>
            {find('magic-items/staff-of-the-magi') && <div className="discovery-art"><EntryArtwork item={find('magic-items/staff-of-the-magi')}/></div>}
            <h2>Staff of the Magi</h2>
            <p>
              An apex arcane focus allowing the wielder to absorb incoming
              spells, conjure planar portals, and execute retributive strikes.
            </p>
            <ButtonLink to="/entry/magic-items/staff-of-the-magi">
              Inspect Relic
            </ButtonLink>
          </div>
          <div className="panel padded">
            <Label>Real-time</Label>
            <h3>Sanctum Log</h3>
            <ShelfRows items={recent.slice(0, 3)} />
          </div>
          <div className="panel padded">
            <h3>Grimoire Synchrony</h3>
            <p>Browser-local storage · {saved.length} bookmarked entries</p>
            <button
              className="btn secondary"
              onClick={() =>
                exportFile('scholar-grimoire', {
                  entries: saved,
                  notes: shelf.notes,
                })
              }
            >
              Export JSON
            </button>
          </div>
          <ButtonLink secondary to="/profile">
            Open Scholar Profile
          </ButtonLink>
          <section className="panel padded">
            <Label>Spell Slots</Label>
            <h3>Daily Arcane Reserves</h3>
            <div className="slot-reserves">
              {shelf.slots.map((count, i) => (
                <button
                  key={i}
                  disabled={!count}
                  aria-label={
                    'Spend level ' +
                    (i + 1) +
                    ' spell slot, ' +
                    count +
                    ' remaining'
                  }
                  onClick={() =>
                    update((s) => ({
                      slots: s.slots.map((n, j) =>
                        j === i ? Math.max(0, n - 1) : n,
                      ),
                    }))
                  }
                >
                  <small>{['1st', '2nd', '3rd', '4th'][i]}</small>
                  <span>{'●'.repeat(count) || '—'}</span>
                </button>
              ))}
            </div>
            <button
              className="gold"
              onClick={() => update({ slots: [4, 3, 3, 1] })}
            >
              Restore after long rest
            </button>
          </section>
        </aside>
      </div>
    </div>
  )
}
