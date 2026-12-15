import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#menu', label: 'Menu', id: 'menu' },
  { href: '#dapur', label: 'Dapur', id: 'dapur' },
  { href: '#jam', label: 'Jam Buka', id: 'jam' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-bone/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#atas" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-md bg-ink text-bone" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 11h16c0 5-3.6 8-8 8s-8-3-8-8Z" />
              <path d="M8 8c-.7-1.2.7-1.8 0-3M12 8c-.7-1.2.7-1.8 0-3M16 8c-.7-1.2.7-1.8 0-3" />
            </svg>
          </span>
          <span className="font-display text-lg tracking-wide uppercase">Ronin Ramen</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.id ? 'true' : undefined}
              className={`relative py-1 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-vermilion after:transition-transform hover:text-ink ${
                active === l.id ? 'text-ink after:scale-x-100' : 'text-muted after:scale-x-0'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#admin"
            className="rounded-full border border-hairline px-3.5 py-1.5 text-xs font-semibold tracking-wide text-muted uppercase transition-colors hover:border-vermilion hover:text-vermilion"
          >
            Admin
          </a>
          <a
            href="#pesan"
            className="rounded-full bg-vermilion px-5 py-2.5 text-sm font-semibold text-bone transition-transform hover:-translate-y-0.5 hover:bg-vermilion-dark"
          >
            Pesan Meja
          </a>
        </nav>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-md border border-hairline md:hidden"
          aria-expanded={open}
          aria-controls="nav-mobile"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div id="nav-mobile" className="border-t border-hairline bg-bone md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block border-b border-hairline px-5 py-3.5 font-medium ${
                active === l.id ? 'bg-ink/[.04] text-vermilion' : 'text-ink'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a href="#admin" onClick={() => setOpen(false)} className="block border-b border-hairline px-5 py-3.5 font-medium text-ink">
            Admin
          </a>
          <a
            href="#pesan"
            onClick={() => setOpen(false)}
            className="m-4 block rounded-full bg-vermilion px-5 py-3 text-center font-semibold text-bone"
          >
            Pesan Meja
          </a>
        </div>
      )}
    </header>
  )
}
