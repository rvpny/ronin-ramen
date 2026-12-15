export default function Story() {
  return (
    <section id="dapur" className="bg-broth text-bone">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-ember uppercase">Dapur</p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-none uppercase">
              Kuah tidak bisa
              <br />
              <span className="text-ember">diburui.</span>
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-bone/75">
            <p>
              Setiap malam pukul sepuluh, tulang dan sayuran masuk kuali besar. Api kecil,
              dua belas jam, tanpa penutup instan. Pagi berikutnya kuahnya disaring dua kali.
            </p>
            <p>
              Mie dibuat dari tepung gandum keras, air alkali, dan telur. Tidak ada yang
              dikirim dari pabrik; kalau mie habis, dapur tutup lebih awal.
            </p>
            <dl className="grid grid-cols-2 gap-6 border-t border-bone/15 pt-8">
              {[
                ['12 jam', 'Rebus kuah'],
                ['06.00', 'Adonan mie'],
                ['1 kuali', 'Per hari'],
                ['Tanpa', 'MSG tambahan'],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl uppercase">{v}</dt>
                  <dd className="text-xs tracking-wide text-bone/50 uppercase">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
