import { hours } from '../data/ramenData.js'

export default function HoursSection() {
  return (
    <section id="jam" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-vermilion uppercase">Mampir</p>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-none uppercase">Meja terbatas, kuah lebih terbatas.</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Dua puluh dua kursi, satu counter. Reservasi disarankan untuk akhir pekan;
            walk-in selalu kami usahakan.
          </p>
          <address className="mt-8 space-y-1 text-sm not-italic">
            <p className="font-semibold">Jl. Senopati No. 17</p>
            <p className="text-muted">Kebayoran Baru, Jakarta Selatan 12190</p>
            <p className="pt-3">
              <a href="tel:+6281234567890" className="font-semibold underline decoration-vermilion underline-offset-4 hover:text-vermilion">
                (+62) 812-3456-7890
              </a>
            </p>
          </address>
        </div>
        <div className="rounded-2xl border border-hairline p-6 md:p-8">
          <h3 className="mb-5 text-xs font-semibold tracking-[0.18em] text-muted uppercase">Jam buka</h3>
          <dl className="divide-y divide-hairline">
            {hours.map((h) => (
              <div key={h.day} className="flex items-baseline justify-between py-3">
                <dt className="font-medium">{h.day}</dt>
                <dd className={`text-sm font-semibold tabular-nums ${h.time === 'Tutup' ? 'text-vermilion' : ''}`}>{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs leading-relaxed text-muted">
            Dapur berhenti menerima pesanan 30 menit sebelum tutup, atau lebih awal bila kuah habis.
          </p>
        </div>
      </div>
    </section>
  )
}
