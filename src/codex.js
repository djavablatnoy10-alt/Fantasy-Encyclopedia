import axios from 'axios'
import localforage from 'localforage'

export const api = axios.create({
  baseURL: 'https://www.dnd5eapi.co/api/2014/',
  timeout: 6500,
})
export const categories = {
  monsters: [
    'Monsters',
    'Bestiary',
    '84684.jpg',
    '3adb3.svg',
    'From ancient dragons to spectral wraiths, cataloged with challenge ratings, traits, and combat actions.',
  ],
  spells: [
    'Spells',
    'Arcana',
    'c3810.jpg',
    '12412.svg',
    'Arcane incantations, divine miracles, and cantrips organized by school, level, and casting time.',
  ],
  classes: [
    'Classes',
    'Archetypes',
    '',
    'f8cb6.svg',
    'Fighters, Wizards, Rogues, and Paladins — full archetypes, hit dice, and progression paths.',
  ],
  equipment: [
    'Equipment',
    'Armory',
    'b70cf.jpg',
    '8b4fb.svg',
    'Legendary runic blades, enchanted armor, spell scrolls, and wondrous adventuring gear.',
  ],
  races: [
    'Races',
    'Lineage',
    '',
    'b4cb7.svg',
    'Ancestral traits, languages, walking speeds, and lineages.',
  ],
  'magic-items': [
    'Magic Items',
    'Vault',
    '',
    '7c55f.svg',
    'Enchanted artifacts, wondrous items, and treasures of every rarity.',
  ],
  feats: [
    'Feats',
    'Mastery',
    '',
    '17cee.svg',
    'Specialized talents, combat maneuvers, and passive abilities.',
  ],
  rules: [
    'Rules',
    'Arbitration',
    '',
    '64dbd.svg',
    'Core mechanics, combat rules, and adventuring guidance.',
  ],
  subclasses: [
    'Subclasses',
    'Disciplines',
    '',
    '1ce16.svg',
    'Martial traditions, divine domains, and arcane specializations.',
  ],
  subraces: [
    'Subraces',
    'Ancestry',
    '',
    'b4cb7.svg',
    'Heritage and abilities of the peoples of the realms.',
  ],
  'ability-scores': [
    'Ability Scores',
    'Attributes',
    '',
    '61c7a.svg',
    'The six abilities and the skills governed by each.',
  ],
  alignments: [
    'Alignments',
    'Ethics',
    '',
    '64dbd.svg',
    'Moral and ethical outlooks in the multiverse.',
  ],
  backgrounds: [
    'Backgrounds',
    'Origins',
    '',
    'c36cc.svg',
    'Starting proficiencies, equipment, and character background features.',
  ],
  conditions: [
    'Conditions',
    'Status',
    '',
    '79f48.svg',
    'The effects of conditions on creatures in play.',
  ],
  'damage-types': [
    'Damage Types',
    'Damage',
    '',
    '3adb3.svg',
    'Damage categories used by attacks and spells.',
  ],
  'equipment-categories': [
    'Equipment Categories',
    'Inventory',
    '',
    'ebabf.svg',
    'Browse the gear and magic items in each equipment family.',
  ],
  features: [
    'Class Features',
    'Advancement',
    '',
    '61c7a.svg',
    'Abilities gained through class and subclass progression.',
  ],
  languages: [
    'Languages',
    'Lexicon',
    '',
    '1ce16.svg',
    'Languages, scripts, and the peoples who speak them.',
  ],
  'magic-schools': [
    'Magic Schools',
    'Disciplines',
    '',
    '12412.svg',
    'The eight schools that classify magic.',
  ],
  proficiencies: [
    'Proficiencies',
    'Training',
    '',
    '17cee.svg',
    'Training in weapons, tools, skills, and saving throws.',
  ],
  skills: [
    'Skills',
    'Ability Checks',
    '',
    '61c7a.svg',
    'Skills and their associated ability scores.',
  ],
  traits: [
    'Racial Traits',
    'Heritage',
    '',
    'b4cb7.svg',
    'Ancestral abilities and their options.',
  ],
  'weapon-properties': [
    'Weapon Properties',
    'Armory',
    '',
    '8b4fb.svg',
    'Properties that govern how weapons are wielded.',
  ],
  'rule-sections': [
    'Rule Sections',
    'Chapters',
    '',
    '64dbd.svg',
    'Individual sections of the System Reference Document.',
  ],
}
export const indexCategories = Object.keys(categories).filter(
  (c) => c !== 'rule-sections',
)
export const featured = [
  'monsters/ancient-red-dragon',
  'spells/fireball',
  'equipment/sunforged-longsword',
  'monsters/lich',
  'spells/healing-word',
  'classes/wizard',
  'subraces/high-elf',
  'magic-items/bag-of-holding',
]
export const popular = [
  featured[0],
  featured[1],
  'magic-items/moonblade',
  'subclasses/circle-of-the-moon',
]
export const art = {
  [featured[0]]: '84684.jpg',
  [featured[1]]: 'c3810.jpg',
  [featured[2]]: 'b70cf.jpg',
}
const localEntries = [
  {
    category: 'equipment',
    index: 'sunforged-longsword',
    name: 'Sunforged Longsword',
    desc: [
      'Tempered in celestial dragonfire and blessed by solar clerics, this runic blade emanates daylight within 15 feet.',
    ],
    rarity: { name: 'Very Rare' },
    weight: 3,
    damage: { damage_dice: '1d8+2', damage_type: { name: 'Slashing' } },
    properties: [{ name: 'Versatile (1d10)' }],
  },
  {
    category: 'magic-items',
    index: 'moonblade',
    name: 'Moonblade',
    desc: [
      'Passed down through elven bloodlines. Each wielder etches a unique master rune onto its silver steel upon rightful ascension.',
    ],
    rarity: { name: 'Legendary' },
    properties: [{ name: 'Finesse' }],
  },
  {
    category: 'subclasses',
    index: 'circle-of-the-moon',
    name: 'Circle of the Moon',
    class: { name: 'Druid' },
    desc: [
      'Fierce guardians of primeval wildlands who transform into ferocious apex predators through Combat Wild Shape and Primal Strike.',
    ],
  },
].map((item) => ({ ...item, curated: true }))
export const keyOf = (item) => item.category + '/' + item.index
export const pathOf = (item) => '/entry/' + keyOf(item)
export const groupOf = (cat) =>
  ({ subraces: 'races', subclasses: 'classes' })[cat] || cat
export const asset = (name) => '/assets/' + name
export const names = (values) => values?.map((v) => v.name || v).join(', ')
export const titleCase = (text) =>
  String(text)
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
export const kind = (x) =>
  x.school?.name ||
  x.type ||
  x.rarity?.name ||
  x.equipment_category?.name ||
  x.class?.name ||
  x.race?.name ||
  categories[x.category][1]
export const description = (x) =>
  (Array.isArray(x.desc)
    ? x.desc.find((s) => s.length > 55) || x.desc[0]
    : x.desc) ||
  x.size_description ||
  (x.category === 'monsters' && x.type
    ? [x.size, x.type].join(' ') +
      ', ' +
      x.alignment +
      '. ' +
      (x.special_abilities?.[0]?.desc || '')
    : x.hit_die
      ? 'Hit die d' +
        x.hit_die +
        '. Saving throws: ' +
        names(x.saving_throws) +
        '.'
      : categories[x.category][4])
export function stats(x) {
  if (x.full_name)
    return [
      ['Ability', x.full_name],
      ['Associated skills', x.skills?.length ?? 0],
    ]
  if (x.ability_score)
    return [
      ['Ability', x.ability_score.name],
      ['Archive', categories[x.category][0]],
    ]
  if (x.script || x.typical_speakers)
    return [
      ['Language type', x.type],
      ['Script', x.script || '—'],
    ]
  if (x.category === 'features' && x.class)
    return [
      ['Class', x.class.name],
      ['Level', x.level],
    ]
  if (x.category === 'equipment-categories' && x.equipment)
    return [
      ['Equipment family', x.name],
      ['Entries', x.equipment.length],
    ]
  if (x.hit_points)
    return [
      ['Hit points', x.hit_points + ' HP'],
      ['Armor class', x.armor_class?.[0]?.value ?? '—'],
    ]
  if (x.school)
    return [
      ['Range', x.range],
      ['Components', x.components.join(', ')],
    ]
  if (x.hit_die)
    return [
      ['Hit die', 'd' + x.hit_die],
      ['Saves', names(x.saving_throws)],
    ]
  if (x.damage)
    return [
      ['Damage', x.damage.damage_dice],
      ['Weight', x.weight + ' lbs'],
    ]
  if (x.cost)
    return [
      ['Cost', x.cost.quantity + ' ' + x.cost.unit],
      ['Weight', x.weight != null ? x.weight + ' lbs' : '—'],
    ]
  if (x.speed)
    return [
      ['Speed', x.speed + ' ft'],
      ['Size', x.size],
    ]
  if (x.rarity)
    return [
      ['Rarity', x.rarity.name],
      ['Type', x.equipment_category?.name || 'Weapon'],
    ]
  return [
    ['Archive', categories[groupOf(x.category)][0]],
    ['Tradition', kind(x)],
  ]
}
let library
const cache = localforage.createInstance({
  name: 'fantasy-encyclopedia',
  storeName: 'srd2014',
})
const cached = (key) => cache.getItem(key).catch(() => null)
const remember = (key, value) => cache.setItem(key, value).catch(() => {})
const pendingIndexes = new Map()

export function refreshIndex(category) {
  if (!pendingIndexes.has(category)) {
    const request = api
      .get(category)
      .then(async ({ data }) => {
        if (!Array.isArray(data.results)) throw Error('Invalid resource index')
        const rows = data.results.map((row) => ({
          ...row,
          category,
          summaryOnly: true,
        }))
        await remember('index/' + category, rows)
        return rows
      })
      .finally(() => pendingIndexes.delete(category))
    pendingIndexes.set(category, request)
  }
  return pendingIndexes.get(category)
}

export function loadLibrary() {
  if (!library)
    library = Promise.all(
      Object.keys(categories).map(async (category) => {
        const { data } = await axios.get('/srd/' + category + '.json')
        return data.map((x) => ({ ...x, category }))
      }),
    )
      .then(async (groups) => {
        const rows = groups.flat()
        const byKey = new Map()
        const lists = await Promise.all(
          indexCategories.map((c) => cached('index/' + c)),
        )
        for (const row of [
          ...lists.filter(Boolean).flat(),
          ...rows,
          ...localEntries,
        ])
          byKey.set(keyOf(row), row)
        return [...byKey.values()]
      })
      .catch((error) => {
        library = null
        throw error
      })
  return library
}
export async function loadEntry(category, index, signal) {
  if (!Object.hasOwn(categories, category)) return null
  const local = (await loadLibrary()).find(
    (x) => x.category === category && x.index === index,
  )
  if (local?.curated) return local
  try {
    const { data } = await api.get(category + '/' + encodeURIComponent(index), {
      signal,
    })
    if (data.index !== index || typeof data.name !== 'string')
      throw Error('Invalid record')
    const item = { ...data, category }
    if (!item.image && local?.image) item.image = local.image
    await remember('record/' + keyOf(item), item)
    return item
  } catch (error) {
    if (signal?.aborted) throw error
    const fallback = (await cached('record/' + category + '/' + index)) || local
    if (fallback && !fallback.summaryOnly) return { ...fallback, offline: true }
    if (error.response?.status === 404) return null
    throw error
  }
}

async function bundledSupplement(path) {
  const [category, index, section, level, ...rest] = path.split('/')
  if (rest.length || (level && section !== 'levels')) return null
  if (!['classes', 'subclasses'].includes(category)) return null
  if (section === 'levels') {
    const { data } = await axios.get('/srd/levels.json')
    const base = '/api/2014/' + category + '/' + index + '/levels/'
    const rows = data
      .filter((x) => x.url.startsWith(base))
      .sort((a, b) => a.level - b.level)
    if (level) return rows.find((x) => String(x.level) === level)
    return rows.length ? rows : null
  }
  const rows = await loadLibrary()
  if (section === 'spells' && category === 'classes') {
    const spells = rows.filter(
      (x) =>
        x.category === 'spells' && x.classes?.some((c) => c.index === index),
    )
    return {
      count: spells.length,
      results: spells.map(({ index, name, url }) => ({ index, name, url })),
    }
  }
  if (section === 'spellcasting')
    return rows.find((x) => x.category === category && x.index === index)
      ?.spellcasting
  return null
}
export async function loadSupplement(path, signal) {
  try {
    const { data } = await api.get(path, { signal })
    await remember('supplement/' + path, data)
    return { data, offline: false }
  } catch (error) {
    if (signal?.aborted) throw error
    const data =
      (await cached('supplement/' + path)) || (await bundledSupplement(path))
    if (data) return { data, offline: true }
    throw error
  }
}
export function exportFile(name, data) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = name + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
