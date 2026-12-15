import { useState } from 'react'
import { Check, CreditCard, QrCode, Wallet, Banknote, ArrowLeft } from 'lucide-react'
import { paymentMethods } from '../../data/catalog.js'
import { useShop } from '../../context/ShopContext.jsx'
import { go } from '../../hooks/useRoute.js'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

const icons = { qris: QrCode, va: CreditCard, wallet: Wallet, cash: Banknote }

export default function Checkout() {
  const { cart, subtotal, clearCart, pushNotif } = useShop()
  const [method, setMethod] = useState('qris')
  const [step, setStep] = useState('form')
  const [paid, setPaid] = useState(null)
  const [orderCode] = useState(() => 'RN-' + Math.floor(1100 + Math.random() * 400))
  const [form, setForm] = useState({ nama: '', telepon: '', alamat: '', catatan: '' })

  const tax = Math.round(subtotal * 0.1)
  const service = cart.length ? 5000 : 0
  const total = subtotal + tax + service

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const pay = (e) => {
    e.preventDefault()
    setPaid({ total, method, name: form.nama })
    setStep('success')
    pushNotif('Pembayaran demo berhasil', `${orderCode} · ${rupiah(total)}`)
    clearCart()
  }

  if (cart.length === 0 && step !== 'success') {
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <p className="font-display text-4xl uppercase">Keranjang kosong</p>
        <p className="mt-3 text-muted">Tambahkan sesuatu dulu dari katalog.</p>
        <button type="button" onClick={() => go('katalog')} className="mt-6 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-bone hover:bg-vermilion">
          Buka katalog
        </button>
      </section>
    )
  }

  if (step === 'success') {
    return (
      <section className="mx-auto max-w-2xl px-5 py-20 text-center sm:px-8">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-[#5C6B3C] text-bone">
          <Check className="size-8" />
        </div>
        <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-none uppercase">Pesanan diterima.</h1>
        <p className="mt-3 text-muted">
          Terima kasih{paid?.name ? `, ${paid.name}` : ''}! Kode pesanan <span className="font-semibold text-ink">{orderCode}</span>. Ini demo UI — tidak ada pembayaran asli yang diproses.
        </p>
        <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-hairline p-6 text-left text-sm">
          <div className="flex justify-between border-b border-hairline pb-2"><span className="text-muted">Total</span><span className="font-semibold">{rupiah(paid?.total ?? 0)}</span></div>
          <div className="flex justify-between border-b border-hairline py-2"><span className="text-muted">Metode</span><span className="font-medium">{paymentMethods.find((m) => m.id === paid?.method)?.name}</span></div>
          <div className="flex justify-between pt-2"><span className="text-muted">Estimasi</span><span className="font-medium">± 25 menit</span></div>
        </div>
        <button type="button" onClick={() => { setStep('form'); go('katalog') }} className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bone hover:bg-vermilion">
          Kembali ke katalog
        </button>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16">
      <a href="#katalog" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-vermilion">
        <ArrowLeft className="size-4" /> Lanjut belanja
      </a>
      <h1 className="mt-6 font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-none uppercase">Checkout</h1>

      <form onSubmit={pay} className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-8">
          <fieldset>
            <legend className="mb-3 text-xs font-semibold tracking-[0.18em] text-muted uppercase">1 · Data pengiriman</legend>
            <div className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-semibold">Nama
                  <input required name="nama" value={form.nama} onChange={update} placeholder="Nama penerima" className="rounded-lg border border-hairline bg-transparent px-3.5 py-2.5 font-normal outline-none focus:border-vermilion" />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">WhatsApp
                  <input required name="telepon" value={form.telepon} onChange={update} placeholder="+62..." className="rounded-lg border border-hairline bg-transparent px-3.5 py-2.5 font-normal outline-none focus:border-vermilion" />
                </label>
              </div>
              <label className="grid gap-1.5 text-sm font-semibold">Alamat
                <textarea required name="alamat" value={form.alamat} onChange={update} rows="2" placeholder="Jalan, nomor, kota" className="resize-none rounded-lg border border-hairline bg-transparent px-3.5 py-2.5 font-normal outline-none focus:border-vermilion" />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">Catatan (opsional)
                <input name="catatan" value={form.catatan} onChange={update} placeholder="Tanpa bawang, level 2, dll." className="rounded-lg border border-hairline bg-transparent px-3.5 py-2.5 font-normal outline-none focus:border-vermilion" />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-xs font-semibold tracking-[0.18em] text-muted uppercase">2 · Metode pembayaran</legend>
            <div className="grid gap-2">
              {paymentMethods.map((m) => {
                const Icon = icons[m.icon] || CreditCard
                return (
                  <label key={m.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition-colors ${method === m.id ? 'border-vermilion bg-vermilion/5' : 'border-hairline hover:border-ink/30'}`}>
                    <input type="radio" name="method" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} className="accent-vermilion" />
                    <Icon className="size-4 text-muted" aria-hidden="true" />
                    <span className="flex-1">
                      <span className="block font-semibold">{m.name}</span>
                      <span className="block text-xs text-muted">{m.desc}</span>
                    </span>
                    {method === m.id && <Check className="size-4 text-vermilion" />}
                  </label>
                )
              })}
            </div>
            <p className="mt-2 text-xs text-muted">Demo UI: tidak ada transaksi asli, tidak ada data pembayaran yang dikirim.</p>
          </fieldset>
        </div>

        <aside className="h-fit rounded-2xl border border-hairline p-6">
          <h2 className="mb-4 font-display text-xl uppercase">Ringkasan</h2>
          <ul className="mb-4 space-y-2 border-b border-hairline pb-4 text-sm">
            {cart.map((l) => (
              <li key={l.key} className="flex justify-between gap-3">
                <span className="text-muted">{l.name} <span className="text-xs">× {l.qty}</span></span>
                <span className="shrink-0 tabular-nums">{rupiah(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{rupiah(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Pajak 10%</dt><dd className="tabular-nums">{rupiah(tax)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Biaya layanan</dt><dd className="tabular-nums">{rupiah(service)}</dd></div>
            <div className="flex justify-between border-t border-hairline pt-2 text-base font-semibold"><dt>Total</dt><dd className="tabular-nums">{rupiah(total)}</dd></div>
          </dl>
          <button type="submit" className="mt-5 w-full rounded-full bg-vermilion py-3.5 text-sm font-semibold text-bone transition-colors hover:bg-vermilion-dark">
            Bayar {rupiah(total)}
          </button>
          <p className="mt-2 text-center text-[11px] text-muted">Simulasi pembayaran · aman &amp; tanpa biaya</p>
        </aside>
      </form>
    </section>
  )
}
