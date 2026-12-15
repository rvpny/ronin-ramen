import BowlArt from './BowlArt.jsx'

export default function Hero() {
  return (
    <section id="atas" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 md:grid-cols-[1.1fr_.9fr] md:pb-24 md:pt-20">
        <div>
          <p className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-hairline px-3.5 py-1.5 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
            <span className="size-1.5 rounded-full bg-vermilion" aria-hidden="true" />
            Ramen House · Jakarta
          </p>
          <h1 className="reveal-late font-display text-[clamp(3rem,9vw,6.2rem)] leading-[0.95] tracking-tight uppercase">
            Mie jujur,
            <br />
            <span className="text-vermilion">kuah sabar.</span>
          </h1>
          <p className="reveal-latest mt-6 max-w-md text-base leading-relaxed text-muted md:text-lg">
            Kuah direbus 12 jam, mie dibuat sendiri setiap pagi. Satu mangkuk,
            tanpa jalan pintas.
          </p>
          <div className="reveal-latest mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#pesan"
              className="rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bone transition-transform hover:-translate-y-0.5 hover:bg-vermilion"
            >
              Pesan Meja
            </a>
            <a
              href="#menu"
              className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-vermilion hover:text-vermilion"
            >
              Lihat Menu
            </a>
          </div>
          <dl className="reveal-latest mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-hairline pt-6">
            {[
              ['12 jam', 'Kuah direbus'],
              ['11.00', 'Buka setiap hari'],
              ['4.8★', 'Rating tamu'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl tracking-wide">{value}</dt>
                <dd className="text-xs font-medium tracking-wide text-muted uppercase">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-x-6 bottom-4 h-4/5 rounded-full bg-vermilion/10 blur-2xl" aria-hidden="true" />
          <BowlArt className="relative w-full" />
        </div>
      </div>
    </section>
  )
}
