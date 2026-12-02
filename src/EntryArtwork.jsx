import { useState } from 'react'
import { art, asset, categories, keyOf } from './codex'

const variants = {
  details: { 'monsters/ancient-red-dragon': '5ca5c.jpg' },
  favorites: {
    'spells/fireball': '7a585.jpg',
    'equipment/sunforged-longsword': 'a141d.jpg',
  },
}

function apiImage(path) {
  if (!path) return null
  try {
    const url = new URL(path, 'https://www.dnd5eapi.co/')
    if (
      url.origin === 'https://www.dnd5eapi.co' &&
      /^\/(?:api\/)?(?:2014\/)?images\//.test(url.pathname)
    )
      return url.href
  } catch {
    // The category cover remains available for an invalid image address.
  }
  return null
}

export default function EntryArtwork({ item, variant, emblem }) {
  const key = keyOf(item)
  const design = variants[variant]?.[key] || art[key]
  const artworkKey = key === 'ability-scores/con' ? 'ability-scores/constitution' : key
  const sources = [design && asset(design), '/art/' + artworkKey + '.webp', apiImage(item.image)].filter(
    Boolean,
  )
  return (
    <Artwork
      key={JSON.stringify(sources)}
      sources={sources}
      item={item}
      emblem={emblem}
    />
  )
}

function Artwork({ sources, item, emblem }) {
  const [index, setIndex] = useState(0)
  const source = sources[index]
  if (source)
    return (
      <img
        className="artwork"
        src={source}
        alt={item.name}
        decoding="async"
        onError={() => setIndex(index + 1)}
      />
    )
  return (
    <div
      className="entry-cover"
      role="img"
      aria-label={categories[item.category][0] + ' category cover'}
    >
      <span className="sigil">
        <img
          className="icon"
          src={asset(emblem || categories[item.category][3])}
          alt=""
        />
      </span>
    </div>
  )
}
