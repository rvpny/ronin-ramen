import { useState } from 'react'

const initial = { nama: '', tanggal: '', jam: '19:00', orang: '2', telepon: '' }

export default function Reservation() {
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="pesan" className="border-t border-hairline bg-vermilion text-bone">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <h2 className="font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-none uppercase">
            Ambil
            <br />
            kursimu.
          </h2>
          <p className="mt-5 max-w-md text-bone/80">
            Konfirmasi lewat WhatsApp dalam beberapa menit. Tanpa biaya reservasi,
            cukup datang tepat waktu.
          </p>
          <p className="mt-8 text-sm text-bone/70">
            Lebih suka telepon?{' '}
            <a href="tel:+6281234567890" className="font-semibold text-bone underline underline-offset-4">
              (+62) 812-3456-7890
            </a>
          </p>
        </div>

        {sent ? (
          <div className="rounded-2xl bg-bone p-8 text-ink">
            <p className="text-xs font-semibold tracking-[0.18em] text-vermilion uppercase">Terkirim</p>
            <h3 className="mt-2 font-display text-3xl uppercase">Sampai jumpa, {form.nama || 'tamu'}.</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Permintaan untuk {form.orang} orang pada {form.tanggal || 'tanggal yang dipilih'} pukul {form.jam} sudah kami terima.
              Kami konfirmasi lewat WhatsApp sebentar lagi.
            </p>
            <button
              type="button"
              onClick={() => { setForm(initial); setSent(false) }}
              className="mt-6 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-vermilion hover:text-vermilion"
            >
              Pesan lagi
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-4 rounded-2xl bg-bone p-6 text-ink md:p-8">
            <label className="grid gap-1.5 text-sm font-semibold">
              Nama
              <input
                required
                name="nama"
                value={form.nama}
                onChange={update}
                placeholder="Nama kamu"
                className="rounded-lg border border-hairline bg-transparent px-3.5 py-2.5 font-normal outline-none transition-colors focus:border-vermilion"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">
                Tanggal
                <input
                  required
                  type="date"
                  name="tanggal"
                  value={form.tanggal}
                  onChange={update}
                  className="rounded-lg border border-hairline bg-transparent px-3.5 py-2.5 font-normal outline-none transition-colors focus:border-vermilion"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">
                Jam
                <select
                  name="jam"
                  value={form.jam}
                  onChange={update}
                  className="rounded-lg border border-hairline bg-transparent px-3.5 py-2.5 font-normal outline-none transition-colors focus:border-vermilion"
                >
                  {['11:30', '12:30', '17:30', '18:30', '19:00', '19:30', '20:30'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">
                Jumlah orang
                <select
                  name="orang"
                  value={form.orang}
                  onChange={update}
                  className="rounded-lg border border-hairline bg-transparent px-3.5 py-2.5 font-normal outline-none transition-colors focus:border-vermilion"
                >
                  {['1', '2', '3', '4', '5', '6+'].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">
                WhatsApp
                <input
                  required
                  type="tel"
                  name="telepon"
                  value={form.telepon}
                  onChange={update}
                  placeholder="+62..."
                  className="rounded-lg border border-hairline bg-transparent px-3.5 py-2.5 font-normal outline-none transition-colors focus:border-vermilion"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-2 rounded-full bg-ink py-3.5 text-sm font-semibold text-bone transition-colors hover:bg-vermilion-dark"
            >
              Kirim Permintaan
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
