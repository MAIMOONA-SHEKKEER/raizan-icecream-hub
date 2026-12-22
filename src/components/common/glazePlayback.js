// No media source is attached until the section becomes active or a visitor presses Play.
const records = new Set()
let owner = null
let pending = 0
let reduced

function queueUpdate() {
  if (!pending) pending = requestAnimationFrame(update)
}

function score(el) {
  const r = el.getBoundingClientRect()
  const h = Math.min(r.bottom, innerHeight) - Math.max(0, r.top)
  const w = Math.min(r.right, innerWidth) - Math.max(0, r.left)
  if (h <= 0 || w <= 0 || !r.height || !r.width) return 0
  return h / Math.min(innerHeight, r.height) * w / Math.min(innerWidth, r.width)
}

function activate(next) {
  if (owner === next) return
  if (owner) {
    owner.manual = false
    owner.media.pause()
  }
  owner = next
}
function update() {
  pending = 0
  let next = null
  let best = 0.30
  if (!document.hidden) {
    for (const rec of records) {
      const visible = score(rec.media)
      if (rec === owner && rec.manual && visible > 0.1) {
        next = rec
        break
      }
      if (visible < 0.30) continue
      const rank = visible + (rec === owner ? 0.07 : 0)
      if (rank > best) { best = rank; next = rec }
    }
  }
  activate(next)
  if (!next || next.hold || next.media.ended || !next.media.paused || next.starting) return
  if (next.manual || (!reduced.matches && !navigator.connection?.saveData)) next.start()
}
function onVisibility() {
  if (document.hidden) activate(null)
  else queueUpdate()
}
function onPreference() {
  if (reduced.matches) activate(null)
  queueUpdate()
}
function watch() {
  reduced = matchMedia('(prefers-reduced-motion: reduce)')
  reduced.addEventListener('change', onPreference)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('scroll', queueUpdate, { passive: true, capture: true })
  window.addEventListener('resize', queueUpdate)
}
function unwatch() {
  reduced.removeEventListener('change', onPreference)
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('scroll', queueUpdate, true)
  window.removeEventListener('resize', queueUpdate)
  cancelAnimationFrame(pending)
  pending = 0
}

export function mountGlaze(media, button, base) {
  if (!records.size) watch()
  let disposed = false
  media.muted = true
  const rec = { media, manual: false, hold: false, starting: false, start }
  const label = () => {
    const action = media.error ? 'Retry' : media.ended ? 'Replay' : media.paused ? 'Play' : 'Pause'
    button.textContent = action
    button.setAttribute('aria-label', action + ' · ' + (media.getAttribute('aria-label') || 'GLAZE'))
  }
  function failed() {
    rec.hold = true
    rec.manual = false
    label()
  }
  async function start() {
    rec.starting = true
    try {
      if (!media.hasAttribute('src') || media.error) {
        const small = matchMedia('(max-width: 680px)').matches || navigator.connection?.saveData
        media.src = base + (small ? '-small' : '') + '.mp4'
      }
      if (media.ended) media.currentTime = 0
      await media.play()
      if (owner !== rec) media.pause()
    } catch (e) {
      if (!disposed && owner === rec && e.name !== 'AbortError') failed()
    } finally {
      rec.starting = false
      if (!disposed) label()
    }
  }
  function click() {
    activate(rec)
    if (!media.paused) {
      rec.manual = false
      rec.hold = true
      media.pause()
    } else {
      rec.manual = true
      rec.hold = false
      start()
    }
  }
  function end() {
    rec.manual = false
    rec.hold = true
    label()
  }
  const observer = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(queueUpdate, { threshold: [0, .1, .3, .5, .75, 1] }) : null
  observer?.observe(media)
  records.add(rec)
  button.addEventListener('click', click)
  media.addEventListener('play', label)
  media.addEventListener('pause', label)
  media.addEventListener('ended', end)
  media.addEventListener('error', failed)
  button.hidden = false
  label()
  queueUpdate()
  return () => {
    disposed = true
    observer?.disconnect()
    if (owner === rec) activate(null)
    records.delete(rec)
    button.removeEventListener('click', click)
    media.removeEventListener('play', label)
    media.removeEventListener('pause', label)
    media.removeEventListener('ended', end)
    media.removeEventListener('error', failed)
    button.hidden = true
    media.pause()
    media.removeAttribute('src')
    media.load()
    if (!records.size) unwatch()
    else queueUpdate()
  }
}
