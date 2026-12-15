import { ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-bone">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_.8fr_.8fr_1.2fr]">
          <div>
            <p className="font-display text-2xl uppercase">Ronin Ramen</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              Mie jujur, kuah sabar. Satu kuali per hari di Senopati, Jakarta.
            </p>
            <div className="mt-4 flex gap-2">
              {['Instagram', 'TikTok', 'WhatsApp'].map((s) => (
                <a
                  key={s}
                  href={s === 'WhatsApp' ? 'https://wa.me/6281234567890' : 'https://instagram.com'}
                  className="rounded-full border border-hairline px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-vermilion hover:text-vermilion"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Jelajah">
            <h3 className="mb-3 text-xs font-semibold tracking-[0.18em] text-muted uppercase">Jelajah</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#katalog" className="hover:text-vermilion">Katalog</a></li>
              <li><a href="#menu" className="hover:text-vermilion">Menu</a></li>
              <li><a href="#dapur" className="hover:text-vermilion">Dapur</a></li>
              <li><a href="#pesan" className="hover:text-vermilion">Reservasi</a></li>
            </ul>
          </nav>

          <nav aria-label="Kunjungi">
            <h3 className="mb-3 text-xs font-semibold tracking-[0.18em] text-muted uppercase">Kunjungi</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#jam" className="hover:text-vermilion">Jam buka</a></li>
              <li><a href="tel:+6281234567890" className="hover:text-vermilion">(+62) 812-3456-7890</a></li>
              <li><a href="#admin" className="hover:text-vermilion">Admin panel</a></li>
              <li><a href="#checkout" className="hover:text-vermilion">Keranjang</a></li>
            </ul>
          </nav>

          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-[0.18em] text-muted uppercase">Surat dari dapur</h3>
            <p className="mb-3 text-sm text-muted">Menu baru dan acara ramen, sebulan sekali.</p>
            <form
              className="flex border-b border-ink/25"
              onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset() }}
            >
              <label htmlFor="newsletter" className="sr-only">Email</label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="Email kamu"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted/70"
              />
              <button type="submit" aria-label="Kirim" className="px-1 text-vermilion hover:text-vermilion-dark">
                <ArrowRight className="size-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-hairline pt-5 text-xs text-muted">
          <span>© 2026 Ronin Ramen. Semua hak dilindungi.</span>
          <span>Jakarta, Indonesia · Dibuat dengan sabar, seperti kuahnya.</span>
        </div>
      </div>
    </footer>
  )
}
