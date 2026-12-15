import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { categories, products } from '../../data/catalog.js'
import { useShop } from '../../context/ShopContext.jsx'
import { go } from '../../hooks/useRoute.js'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

export default function Catalog() {
  const [category, setCategory] = useState('Semua')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('populer')
  const { addToCart } = useShop()

  const list = useMemo(() => {
    let out = products.filter((p) =>
      (category === 'Semua' || p.category === category) &&
      (p.name.toLowerCase().includes(query.toLowerCase()) || p.desc.toLowerCase().includes(query.toLowerCase())),
    )
    if (sort === 'termurah') out = [...out].sort((a, b) => a.price - b.price)
    if (sort === 'termahal') out = [...out].sort((a, b) => b.price - a.price)
    if (sort === 'nama') out = [...out].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'populer') out = [...out].sort((a, b) => Number(b.popular) - Number(a.popular))
    return out
  }, [category, query, sort])

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-vermilion uppercase">Katalog</p>
          <h1 className="font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-none uppercase">Semua dari dapur.</h1>
        </div>
        <p className="text-sm text-muted">{list.length} produk tersedia</p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              category === c
                ? 'border-ink bg-ink text-bone'
                : 'border-hairline text-muted hover:border-vermilion hover:text-vermilion'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-8 flex flex-col gap-3 border-y border-hairline py-3 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-2.5">
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <span className="sr-only">Cari produk</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari ramen, topping, minuman…"
            className="w-full bg-transparent py-1.5 text-sm outline-none placeholder:text-muted/70"
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-muted">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          <span className="sr-only">Urutkan</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-transparent py-1.5 font-medium text-ink outline-none"
          >
            <option value="populer">Paling populer</option>
            <option value="termurah">Harga terendah</option>
            <option value="termahal">Harga tertinggi</option>
            <option value="nama">Nama A–Z</option>
          </select>
        </label>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-hairline py-16 text-center">
          <p className="font-display text-2xl uppercase text-muted">Tidak ada hasil</p>
          <p className="mt-2 text-sm text-muted">Coba kata kunci lain atau reset filter.</p>
          <button
            type="button"
            onClick={() => { setQuery(''); setCategory('Semua') }}
            className="mt-5 rounded-full border border-ink/20 px-5 py-2 text-sm font-semibold hover:border-vermilion hover:text-vermilion"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <article key={p.id} className="group flex flex-col rounded-2xl border border-hairline p-5 transition-colors hover:border-ink/40">
              <div className="mb-4 flex items-start justify-between">
                <a href={`#produk/${p.id}`} className="grid size-16 place-items-center rounded-xl bg-ink/5 font-display text-2xl text-vermilion transition-colors group-hover:bg-vermilion/10" aria-label={`Lihat detail ${p.name}`}>
                  🍜
                </a>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="rounded-full border border-hairline px-2 py-0.5 text-[10px] font-semibold tracking-widest uppercase text-muted">{p.category}</span>
                  {p.stock === 0 ? (
                    <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold tracking-widest uppercase text-bone">Habis</span>
                  ) : p.stock < 8 ? (
                    <span className="rounded-full bg-vermilion/10 px-2 py-0.5 text-[10px] font-semibold tracking-widest uppercase text-vermilion">Sisa {p.stock}</span>
                  ) : null}
                </div>
              </div>
              <a href={`#produk/${p.id}`} className="font-display text-xl uppercase leading-tight hover:text-vermilion">{p.name}</a>
              <p className="mt-1 flex-1 text-sm text-muted">{p.desc}</p>
              <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
                <span className="font-semibold tabular-nums">{rupiah(p.price)}</span>
                <button
                  type="button"
                  disabled={p.stock === 0}
                  onClick={() => addToCart(p)}
                  className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bone transition-colors hover:bg-vermilion disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {p.stock === 0 ? 'Habis' : '+ Keranjang'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline bg-ink px-6 py-5 text-bone">
        <p className="text-sm">
          <span className="font-semibold">Semua ini UI demo.</span>{' '}
          <span className="text-bone/60">Data produk contoh, tanpa transaksi asli.</span>
        </p>
        <button type="button" onClick={() => go('checkout')} className="rounded-full bg-bone px-5 py-2.5 text-xs font-semibold text-ink hover:bg-ember">
          Coba halaman checkout
        </button>
      </div>
    </section>
  )
}
