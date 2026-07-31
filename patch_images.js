const fs = require('fs')
const path = 'frontend/src/pages/ToursTravel/AllTours.jsx'

let content = fs.readFileSync(path, 'utf8')

// Fix 1: resolveImage — add tour.gallery as fallback image source
// and fix tourImagesJson to also check gallery
const oldResolve = `  try {
    const imgs = JSON.parse(tour.tourImagesJson || '[]')
    if (Array.isArray(imgs) && imgs.length > 0) {
      const first = imgs[0]
      const candidate = typeof first === 'string' ? first : first?.url || first?.src
      const resolved = normaliseUrl(candidate)
      if (resolved) return resolved
    }
  } catch { /* ignore */ }
  return null
}`

const newResolve = `  // Try tourImagesJson then gallery (DB field name)
  for (const field of [tour.tourImagesJson, tour.gallery]) {
    try {
      const imgs = JSON.parse(field || '[]')
      if (Array.isArray(imgs) && imgs.length > 0) {
        const first = imgs[0]
        const candidate = typeof first === 'string' ? first : first?.url || first?.src
        const resolved = normaliseUrl(candidate)
        if (resolved) return resolved
      }
    } catch { /* ignore */ }
  }
  return null
}`

if (content.includes(oldResolve)) {
  content = content.replace(oldResolve, newResolve)
  console.log('resolveImage gallery fix applied.')
} else {
  // Try CRLF
  const oldCRLF = oldResolve.replace(/\n/g, '\r\n')
  if (content.includes(oldCRLF)) {
    content = content.replace(oldCRLF, newResolve)
    console.log('resolveImage gallery fix applied (CRLF).')
  } else {
    console.log('resolveImage pattern NOT found.')
    const idx = content.indexOf('tourImagesJson')
    console.log('Context:', JSON.stringify(content.slice(idx - 20, idx + 200)))
  }
}

fs.writeFileSync(path, content, 'utf8')
console.log('gallery:', content.includes('tour.gallery'))
