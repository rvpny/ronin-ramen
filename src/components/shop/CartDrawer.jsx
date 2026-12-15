import { Minus, Plus, Trash2, X } from 'lucide-react'
import { useShop } from '../../context/ShopContext.jsx'
import { go } from '../../hooks/useRoute.js'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeLine, subtotal } = useShop()
  if (!cartOpen) return null

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Keranjang belanja"
        className="absolute top-0 right-0 flex h-full w-[min(92vw,420px)] flex-col bg-bone shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <h2 className="font-display text-xl uppercase">Keranjang</h2>
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Tutup keranjang" className="grid size-9 place-items-center rounded-full border border-hairline hover:border-vermilion hover:text-vermilion">
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {cart.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="font-display text-2xl uppercase text-muted">Masih kosong</p>
                <p className="mt-2 mb-5 text-sm text-muted">Mangkuk pertamamu menunggu.</p>
                <button
                  type="button"
                  onClick={() => { setCartOpen(false); go('katalog') }}
                  className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-bone hover:bg-vermilion"
                >
                  Lihat katalog
                </button>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {cart.map((l) => (
                <li key={l.key} className="flex gap-3 py-4">
                  <div className="grid size-14 shrink-0 place-items-center rounded-xl bg-ink/5 font-display text-lg text-vermilion">
                    🍜
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold leading-tight">{l.name}</p>
                      <button type="button" onClick={() => removeLine(l.key)} aria-label={`Hapus ${l.name}`} className="text-muted hover:text-vermilion">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    {l.extras.length > 0 && (
                      <p className="mt-0.5 text-xs text-muted">+ {l.extras.map((e) => e.name).join(', ')}</p>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-hairline">
                        <button type="button" onClick={() => updateQty(l.key, -1)} aria-label="Kurangi" className="grid size-7 place-items-center hover:text-vermilion"><Minus className="size-3" /></button>
                        <span className="w-6 text-center text-sm font-semibold tabular-nums">{l.qty}</span>
                        <button type="button" onClick={() => updateQty(l.key, 1)} aria-label="Tambah" className="grid size-7 place-items-center hover:text-vermilion"><Plus className="size-3" /></button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums">{rupiah(l.price * l.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-hairline p-5">
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="font-semibold tabular-nums">{rupiah(subtotal)}</span>
            </div>
            <p className="mb-4 text-xs text-muted">Pajak dan service dihitung di checkout.</p>
            <button
              type="button"
              onClick={() => { setCartOpen(false); go('checkout') }}
              className="w-full rounded-full bg-vermilion py-3.5 text-sm font-semibold text-bone transition-colors hover:bg-vermilion-dark"
            >
              Lanjut ke pembayaran
            </button>
            <button type="button" onClick={() => setCartOpen(false)} className="mt-2 w-full py-2 text-xs font-medium text-muted hover:text-ink">
              Lanjut belanja
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
