import { useState } from 'react'
import { menu, sides } from '../data/ramenData.js'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

function Spice({ level }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={level === 0 ? 'Tidak pedas' : `Level pedas ${level} dari 3`}>
      {Array.from({ length: 3 }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 w-4 rounded-full ${i < level ? 'bg-vermilion' : 'bg-hairline'}`}
          aria-hidden="true"
        />
      ))}
    </span>
  )
}

export default function MenuSection() {
  const [active, setActive] = useState(menu[1])

  return (
    <section id="menu" className="border-y border-hairline bg-bone">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-vermilion uppercase">Dari kuali</p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-none uppercase">Enam kuah, enam mangkuk.</h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Semua kuah direbus malam sebelumnya. Habis, ya habis.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {menu.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActive(item)}
                  aria-pressed={active.id === item.id}
                  className={`group flex w-full items-baseline gap-4 py-4 text-left transition-colors ${
                    active.id === item.id ? 'text-vermilion' : 'text-ink hover:text-vermilion'
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-xl tracking-wide uppercase">{item.name}</span>
                      <span className="rounded-full border border-current px-2 py-0.5 text-[10px] font-semibold tracking-widest uppercase opacity-70">
                        {item.tag}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">{item.style}</span>
                  </span>
                  <span className="hidden shrink-0 sm:block">
                    <Spice level={item.spice} />
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums">{rupiah(item.price)}</span>
                </button>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-2xl border border-hairline bg-bone p-6 md:p-7 lg:sticky lg:top-24">
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-muted uppercase">Detail mangkuk</p>
            <h3 className="font-display text-3xl tracking-wide uppercase">{active.name}</h3>
            <p className="mt-1 text-sm text-vermilion">{active.style}</p>
            <dl className="mt-6 space-y-3 text-sm">
              {[
                ['Kuah', active.broth],
                ['Mie', active.noodle],
                ['Topping', active.toppings],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[70px_1fr] gap-3 border-b border-hairline pb-3">
                  <dt className="font-semibold text-muted">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-xs font-medium tracking-wide text-muted uppercase">Level pedas</span>
              <Spice level={active.spice} />
            </div>
            <a
              href="#pesan"
              className="mt-6 block rounded-full bg-vermilion py-3 text-center text-sm font-semibold text-bone transition-colors hover:bg-vermilion-dark"
            >
              Pesan {active.name}
            </a>
          </aside>
        </div>

        <div className="mt-14">
          <h3 className="mb-5 font-display text-xl tracking-wide uppercase">Sampingan</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {sides.map((s) => (
              <div key={s.name} className="flex min-h-24 flex-col rounded-xl border border-hairline p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold leading-tight">{s.name}</span>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-vermilion">{rupiah(s.price)}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
