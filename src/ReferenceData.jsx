import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { categories, loadSupplement, titleCase } from './codex'
import { Label } from './ui'

const labelOf = (field) => titleCase(field.replaceAll('-', ' '))
function routeFor(url) {
  if (typeof url !== 'string') return null
  const match = /^\/api\/2014\/([a-z0-9-]+)(?:\/([a-z0-9/-]+))?$/i.exec(url)
  if (!match || !Object.hasOwn(categories, match[1])) return null
  return match[2]
    ? '/entry/' + match[1] + '/' + match[2]
    : '/explore?category=' + match[1]
}
function RecordFields({ record }) {
  return (
    <dl className="reference-fields">
      {Object.entries(record)
        .filter(
          ([k, v]) =>
            !['index', 'url', 'updated_at'].includes(k) &&
            v != null &&
            v !== '' &&
            !(Array.isArray(v) && !v.length),
        )
        .map(([k, v]) => (
          <div key={k}>
            <dt>{labelOf(k)}</dt>
            <dd>
              <Value value={v} label={labelOf(k)} />
            </dd>
          </div>
        ))}
    </dl>
  )
}
function Value({ value, label }) {
  if (value == null) return '—'
  if (Array.isArray(value))
    return (
      <ul className="reference-list">
        {value.map((v, i) => (
          <li key={i}>
            <Value value={v} label={label} />
          </li>
        ))}
      </ul>
    )
  if (typeof value === 'object') {
    const route = routeFor(value.url)
    if (
      route &&
      value.name &&
      Object.keys(value).every((k) =>
        ['url', 'name', 'index', 'type'].includes(k),
      )
    ) {
      return (
        <Link className="gold" to={route}>
          {value.name}
        </Link>
      )
    }
    return <RecordFields record={value} />
  }
  const route = routeFor(value)
  if (route)
    return (
      <Link className="gold" to={route}>
        {label} →
      </Link>
    )
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  return String(value)
}
const identityFields = new Set([
  'name',
  'index',
  'url',
  'category',
  'updated_at',
  'desc',
  'offline',
  'summaryOnly',
  'curated',
  'image',
])
export function ReferenceData({ entry }) {
  const fields = Object.entries(entry).filter(
    ([key, value]) =>
      !identityFields.has(key) &&
      value != null &&
      value !== '' &&
      !(Array.isArray(value) && !value.length),
  )
  if (!fields.length) return null
  return (
    <section className="panel padded api-reference">
      <Label>System Reference Document</Label>
      <h2>Rules &amp; References</h2>
      {fields.map(([k, v]) => {
        if (typeof v !== 'object' || (!Array.isArray(v) && routeFor(v.url)))
          return (
            <div className="reference-line" key={k}>
              <b>{labelOf(k)}</b>
              <Value value={v} label={labelOf(k)} />
            </div>
          )
        return (
          <details className="reference-group" key={k}>
            <summary>
              {labelOf(k)}
              {Array.isArray(v) && <small> {v.length}</small>}
            </summary>
            <Value value={v} label={labelOf(k)} />
          </details>
        )
      })}
    </section>
  )
}
export function Supplement() {
  const { category, index, '*': rest } = useParams()
  const path = [category, index, rest].join('/')
  return (
    <SupplementPage
      key={path}
      path={path}
      category={category}
      index={index}
      section={rest}
    />
  )
}
function SupplementPage({ path, category, index, section }) {
  const [result, setResult] = useState(null),
    [attempt, setAttempt] = useState(0)
  const valid =
    Object.hasOwn(categories, category) &&
    /^[a-z0-9-]+(?:\/[a-z0-9-]+)+$/i.test(path)
  useEffect(() => {
    if (!valid) return
    const controller = new AbortController()
    loadSupplement(path, controller.signal)
      .then((value) => {
        if (!controller.signal.aborted) setResult(value)
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setResult({
            error:
              error.response?.status === 404
                ? 'This reference was not found.'
                : 'This reference could not be loaded.',
          })
      })
    return () => controller.abort()
  }, [path, attempt, valid])
  const rows = result?.data?.results || result?.data
  return (
    <div className="wrap page">
      <Link className="gold" to={'/entry/' + category + '/' + index}>
        ← {labelOf(index)}
      </Link>
      <div className="panel padded api-reference">
        <Label>{categories[category]?.[0] || 'Archive'}</Label>
        <h1>
          {labelOf(index)} · {labelOf(section.replaceAll('/', ' / '))}
        </h1>
        {!valid ? (
          <p>Unknown resource.</p>
        ) : !result ? (
          <p role="status">Loading reference…</p>
        ) : result.error ? (
          <div role="alert">
            <p>{result.error}</p>
            <button
              className="btn secondary"
              onClick={() => {
                setResult(null)
                setAttempt((a) => a + 1)
              }}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {result.offline && <small>Reading the cached reference.</small>}
            {Array.isArray(rows) && rows[0]?.level != null ? (
              <div className="level-list">
                {rows.map((row) => (
                  <details
                    className="reference-group"
                    key={row.index || row.level}
                  >
                    <summary>
                      Level {row.level}
                      {row.features?.length
                        ? ' · ' + row.features.map((f) => f.name).join(', ')
                        : ''}
                    </summary>
                    <RecordFields record={row} />
                  </details>
                ))}
              </div>
            ) : (
              <Value value={rows} label={labelOf(section)} />
            )}
          </>
        )}
      </div>
    </div>
  )
}
