import { Link } from 'react-router-dom'
import { asset, categories, indexCategories } from './codex'
import { Icon, Label } from './ui'
const categoryIcons = {
  monsters: '0440b.svg',
  spells: 'efc4d.svg',
  classes: '61c7a.svg',
  races: 'c36cc.svg',
  equipment: 'ebabf.svg',
  'magic-items': 'bed09.svg',
  feats: '17cee.svg',
  rules: '64dbd.svg',
}
export default function About() {
  return (
    <div className="wrap page about">
      <header className="about-intro">
        <Label>Archival Document · Folio V</Label>
        <h1>About Fantasy Encyclopedia</h1>
        <p>
          The premier open-source digital archive for medieval fantasy tabletop
          RPG adventurers, game masters, and lore seekers.
        </p>
      </header>
      <section className="chronicle">
        <div>
          <Label>The Living Chronicle</Label>
          <h2>A solemn compendium refined for the modern table.</h2>
          <p>
            Fantasy Encyclopedia is an interactive digital codex crafted to make
            table rules, bestiaries, spell grimoires, and arcane armaments
            immediately accessible during critical encounters.
          </p>
          <p>
            The archive brings the atmosphere of an illuminated gothic tome to a
            searchable reference for the tabletop.
          </p>
          <div className="metrics">
            <div>
              <b>320+</b>
              <small>Monsters cataloged</small>
            </div>
            <div>
              <b>319</b>
              <small>Indexed spells</small>
            </div>
            <div>
              <b>5e</b>
              <small>Rules edition</small>
            </div>
          </div>
        </div>
        <figure>
          <img
            src={asset('cda3d.jpg')}
            alt="Vaulted hall of the Great Scriptorium"
          />
          <figcaption>
            The Great Scriptorium <small>FIG. 1.3</small>
          </figcaption>
        </figure>
      </section>
      <section className="section">
        <Label>Classification System</Label>
        <h2>The Codex Categories</h2>
        <div className="quad about-cats">
          {Object.entries(categories)
            .slice(0, 8)
            .map(([c, [name, badge, , , desc]]) => (
              <Link
                to={'/explore?category=' + c}
                key={c}
                className="panel padded"
              >
                <Icon file={categoryIcons[c]} />
                <h3>{name}</h3>
                <p>{desc}</p>
                <small>{badge}　→</small>
              </Link>
            ))}
        </div>
        <Link className="btn secondary" to="/explore">
          Browse all {indexCategories.length} API categories →
        </Link>
      </section>
      <section className="banner">
        <div>
          <Label>Open Source Foundation</Label>
          <h2>Powered by the D&amp;D 5e API</h2>
          <p>
            This work includes material taken from the System Reference Document
            5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at{' '}
            <a href="https://dnd.wizards.com/resources/systems-reference-document">
              the official SRD site
            </a>
            . The SRD 5.1 is licensed under the{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/">
              Creative Commons Attribution 4.0 International License
            </a>
            .
          </p>
          <div className="actions">
            <a className="btn primary" href="https://www.dnd5eapi.co/">
              Visit API Documentation ↗
            </a>
            <a
              className="btn secondary"
              href="https://github.com/5e-bits/5e-database"
            >
              View Source Database ↗
            </a>
          </div>
        </div>
        <pre>
          {
            'GET /api/2014/spells/fireball\n\n{\n  "name": "Fireball",\n  "level": 3,\n  "range": "150 feet"\n}'
          }
        </pre>
      </section>
      <div className="trio info-tiles">
        {[
          [
            'Atmosphere',
            'Arcane Dark Palette',
            'Volcanic charcoal, muted lavender, and antique gold recall a candlelit scriptorium.',
          ],
          [
            'Typography',
            'Gravitas & Precision',
            'EB Garamond and Plus Jakarta Sans pair scholarly headings with readable statblocks.',
          ],
          [
            'Performance',
            'Zero Table Delays',
            'A bundled search index keeps your reference close at hand throughout the session.',
          ],
        ].map(([l, h, p]) => (
          <div key={l}>
            <Label>{l}</Label>
            <h3>{h}</h3>
            <p>{p}</p>
          </div>
        ))}
      </div>
      <blockquote>
        “Knowledge preserved is power eternal; may your dice roll true and your
        lore stand steadfast.”
      </blockquote>
      <a className="gold" href="/art/credits.txt">Illustration sources and artist credits</a>
    </div>
  )
}
