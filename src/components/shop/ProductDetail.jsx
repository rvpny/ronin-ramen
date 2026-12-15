import { useState } from 'react'
import { ArrowLeft, Minus, Plus } from 'lucide-react'
import { extras, getProduct } from '../../data/catalog.js'
import { useShop } from '../../context/ShopContext.jsx'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

export default function ProductDetail({ id }) {
  const product = getProduct(id)
  const { addToCart, setCartOpen } = useShop()
  const [qty, setQty] = useState(1)
  const [selected, setSelected] = useState([])

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <p className="font-display text-4xl uppercase">Produk tidak ditemukan</p>
        <p className="mt-3 text-muted">Mungkin sudah habis atau tautannya salah.</p>
        <a href="#katalog" className="mt-6 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-bone">Kembali ke katalog</a>
      </section>
    )
  }

  const toggleExtra = (e) => {
    setSelected((s) => (s.find((x) => x.id === e.id) ? s.filter((x) => x.id !== e.id) : [...s, e]))
  }

  const extrasTotal = selected.reduce((s, e) => s + e.price, 0)
  const total = (product.price + extrasTotal) * qty

  const add = () => {
    addToCart(product, qty, selected)
    setCartOpen(true)
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16">
      <a href="#katalog" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-vermilion">
        <ArrowLeft className="size-4" /> Kembali ke katalog
      </a>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          <div className="grid aspect-[4/3] place-items-center rounded-3xl border border-hairline bg-gradient-to-br from-ink/5 to-vermilion/10">
            <span className="text-[7rem] leading-none" aria-hidden="true">🍜</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {['Kuah 12 jam', 'Mie buatan sendiri', 'Topping segar'].map((t) => (
              <div key={t} className="rounded-xl border border-hairline p-3 text-center text-xs font-medium text-muted">{t}</div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-hairline px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-muted">{product.category}</span>
            <span className="rounded-full border border-hairline px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-muted">{product.tag}</span>
            {product.stock > 0 ? (
              <span className="rounded-full bg-[#5C6B3C]/10 px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-[#4a5730]">Stok {product.stock}</span>
            ) : (
              <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-bone">Habis</span>
            )}
          </div>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-none uppercase">{product.name}</h1>
          <p className="mt-3 text-lg font-semibold text-vermilion tabular-nums">{rupiah(product.price)}</p>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">{product.detail}</p>

          <div className="mt-8">
            <h2 className="mb-3 text-xs font-semibold tracking-[0.18em] text-muted uppercase">Tambahan topping</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {extras.map((e) => (
                <label key={e.id} className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${selected.find((x) => x.id === e.id) ? 'border-vermilion bg-vermilion/5' : 'border-hairline hover:border-ink/30'}`}>
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={Boolean(selected.find((x) => x.id === e.id))}
                      onChange={() => toggleExtra(e)}
                      className="size-4 accent-vermilion"
                    />
                    {e.name}
                  </span>
                  <span className="text-muted">+{rupiah(e.price)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-hairline pt-6">
            <div className="inline-flex items-center rounded-full border border-hairline">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Kurangi jumlah" className="grid size-10 place-items-center hover:text-vermilion"><Minus className="size-4" /></button>
              <span className="w-8 text-center font-semibold tabular-nums">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))} aria-label="Tambah jumlah" className="grid size-10 place-items-center hover:text-vermilion"><Plus className="size-4" /></button>
            </div>
            <button
              type="button"
              onClick={add}
              disabled={product.stock === 0}
              className="flex-1 rounded-full bg-vermilion px-6 py-3.5 text-sm font-semibold text-bone transition-colors hover:bg-vermilion-dark disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:min-w-52"
            >
              {product.stock === 0 ? 'Stok habis' : `Tambah ke keranjang · ${rupiah(total)}`}
            </button>
          </div>

          <dl className="mt-8 grid gap-2 text-sm">
            <div className="flex justify-between border-b border-hairline py-2"><dt className="text-muted">Disajikan</dt><dd className="font-medium">± 10 menit</dd></div>
            <div className="flex justify-between border-b border-hairline py-2"><dt className="text-muted">Alergi?</dt><dd className="font-medium">Beri tahu saat pesan</dd></div>
            <div className="flex justify-between py-2"><dt className="text-muted">Dine-in / bungkus</dt><dd className="font-medium">Tersedia</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
