import { useCallback, useEffect, useState } from 'react'
import { loadLibrary, keyOf, refreshIndex, indexCategories } from './codex'

import { Archive } from './context'
const read = (key, fallback, storage = localStorage) => {
  try {
    return JSON.parse(storage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}
const save = (key, value, storage = localStorage) =>
  storage.setItem(key, JSON.stringify(value))
const empty = {
  saved: [],
  recent: [],
  notes: '',
  theme: 'dark',
  scale: 'standard',
  density: false,
  portal: '',
  effects: true,
  slots: [4, 3, 3, 1],
}
const accountsKey = 'codex.accounts.v1'
const sessionKey = 'codex.session.v1'
const hex = (buffer) =>
  Array.from(new Uint8Array(buffer), (i) =>
    i.toString(16).padStart(2, '0'),
  ).join('')
async function digest(password, salt) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  return hex(
    await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: encoder.encode(salt),
        iterations: 210000,
        hash: 'SHA-256',
      },
      key,
      256,
    ),
  )
}
export function ArchiveProvider({ children }) {
  const [accounts, setAccounts] = useState(() => read(accountsKey, {}))
  const [id, setId] = useState(
    () => read(sessionKey, null, sessionStorage) || read(sessionKey, null),
  )
  const user = accounts[id]
  const scope = 'codex.library.' + (user?.id || 'guest')
  const [stores, setStores] = useState(() => read('codex.shelves.v1', {}))
  const shelf = { ...empty, ...stores[scope] }
  const [entries, setEntries] = useState([])
  const [loadError, setLoadError] = useState(false)
  const [indexStatus, setIndexStatus] = useState({})
  const rememberEntry = useCallback((item) => {
    setEntries((previous) => {
      const position = previous.findIndex((x) => keyOf(x) === keyOf(item))
      if (position < 0) return [...previous, item]
      const next = previous.slice()
      next[position] = item
      return next
    })
  }, [])
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    loadLibrary()
      .then(async (data) => {
        if (!active) return
        setEntries((previous) => {
          const merged = new Map(data.map((x) => [keyOf(x), x]))
          for (const item of previous)
            if (!item.summaryOnly) merged.set(keyOf(item), item)
          return [...merged.values()]
        })
        setLoadError(false)
        setIndexStatus({})
        const queue = [...indexCategories]
        async function worker() {
          while (active && queue.length) {
            const category = queue.shift()
            try {
              const rows = await refreshIndex(category)
              if (!active) return
              setEntries((previous) => {
                const seen = new Set(previous.map(keyOf))
                return [
                  ...previous,
                  ...rows.filter((row) => !seen.has(keyOf(row))),
                ]
              })
              setIndexStatus((status) => ({ ...status, [category]: 'live' }))
            } catch {
              if (active)
                setIndexStatus((status) => ({
                  ...status,
                  [category]: 'offline',
                }))
            }
          }
        }
        await Promise.all(Array.from({ length: 5 }, worker))
      })
      .catch(() => {
        if (active) setLoadError(true)
      })
    return () => {
      active = false
    }
  }, [attempt])
  function update(change) {
    setStores((all) => {
      const old = { ...empty, ...all[scope] }
      const next = {
        ...all,
        [scope]: {
          ...old,
          ...(typeof change === 'function' ? change(old) : change),
        },
      }
      save('codex.shelves.v1', next)
      return next
    })
  }
  function setAccountList(next) {
    save(accountsKey, next)
    setAccounts(next)
  }
  function session(value, remember) {
    sessionStorage.removeItem(sessionKey)
    localStorage.removeItem(sessionKey)
    if (value) save(sessionKey, value, remember ? localStorage : sessionStorage)
    setId(value)
  }
  async function register(name, email, password) {
    const all = read(accountsKey, {})
    if (Object.values(all).some((a) => a.email === email.trim().toLowerCase()))
      throw Error('A scholar already uses this email on this device.')
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)))
    const account = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      salt,
      hash: await digest(password, salt),
      joined: new Date().toISOString(),
    }
    setAccountList({ ...all, [account.id]: account })
    session(account.id, true)
  }
  async function login(email, password, persist) {
    const all = read(accountsKey, {})
    const a = Object.values(all).find(
      (v) => v.email === email.trim().toLowerCase(),
    )
    if (!a || a.hash !== (await digest(password, a.salt)))
      throw Error('The email or passphrase is incorrect for this device.')
    setAccounts(all)
    session(a.id, persist)
  }
  async function editAccount(name, email, current, nextPassword) {
    const all = read(accountsKey, {})
    if (!all[id]) throw Error('Sign in to edit your scholar record.')
    const address = email.trim().toLowerCase()
    if (Object.values(all).some((a) => a.id !== id && a.email === address))
      throw Error('That email belongs to another scholar.')
    const a = { ...all[id], name: name.trim(), email: address }
    if (nextPassword) {
      if ((await digest(current, a.salt)) !== a.hash)
        throw Error('Current passphrase is incorrect.')
      a.hash = await digest(nextPassword, a.salt)
    }
    setAccountList({ ...all, [id]: a })
  }
  function removeAccount() {
    const all = read(accountsKey, {})
    delete all[id]
    setAccountList(all)
    setStores((previous) => {
      const next = { ...previous }
      delete next[scope]
      save('codex.shelves.v1', next)
      return next
    })
    session(null)
  }
  function toggle(key) {
    update((s) => ({
      saved: s.saved.includes(key)
        ? s.saved.filter((i) => i !== key)
        : [key, ...s.saved],
    }))
  }
  function visit(key) {
    update((s) => ({
      recent: [key, ...s.recent.filter((i) => i !== key)].slice(0, 40),
    }))
  }
  useEffect(() => {
    document.documentElement.dataset.theme = shelf.theme
    document.documentElement.dataset.scale = shelf.scale
    document.documentElement.dataset.density = shelf.density
      ? 'compact'
      : 'normal'
    document.documentElement.dataset.effects = String(shelf.effects)
  }, [shelf.theme, shelf.scale, shelf.density, shelf.effects])
  const find = (key) => entries.find((x) => keyOf(x) === key)
  return (
    <Archive.Provider
      value={{
        entries,
        indexStatus,
        rememberEntry,
        find,
        shelf,
        update,
        toggle,
        visit,
        user,
        login,
        register,
        logout: () => session(null),
        editAccount,
        removeAccount,
        loadError,
        retry: () => setAttempt((a) => a + 1),
      }}
    >
      {children}
    </Archive.Provider>
  )
}
