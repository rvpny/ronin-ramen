import { useEffect, useState } from 'react'

function getRoute() {
  const hash = window.location.hash.replace('#', '')
  if (!hash || hash === 'atas') return { page: 'home' }
  if (hash === 'admin') return { page: 'admin' }
  if (hash.startsWith('produk/')) return { page: 'product', id: hash.slice(7) }
  if (hash === 'checkout') return { page: 'checkout' }
  if (hash === 'katalog' || hash.startsWith('katalog')) {
    const [, q] = hash.split('?')
    const params = new URLSearchParams(q)
    return { page: 'catalog', category: params.get('kategori') || 'Semua', q: params.get('q') || '' }
  }
  return { page: 'home', anchor: hash }
}

export function useRoute() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const onChange = () => {
      const next = getRoute()
      setRoute(next)
      if (next.page !== 'home' && !next.anchor) window.scrollTo({ top: 0, behavior: 'instant' })
      else if (next.anchor) {
        requestAnimationFrame(() => {
          document.getElementById(next.anchor)?.scrollIntoView({ behavior: 'smooth' })
        })
      }
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export const go = (hash) => { window.location.hash = hash }
