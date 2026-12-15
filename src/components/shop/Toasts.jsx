import { useShop } from '../../context/ShopContext.jsx'

const tones = {
  success: 'border-l-4 border-l-[#5C6B3C]',
  info: 'border-l-4 border-l-vermilion',
  error: 'border-l-4 border-l-red-700',
}

export default function Toasts() {
  const { toasts, dismissToast } = useShop()

  return (
    <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-24 z-[70] flex w-[min(92vw,340px)] flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto rounded-lg border border-hairline bg-bone p-4 shadow-[0_12px_32px_-16px_rgba(23,18,13,.5)] ${tones[t.tone] || tones.info}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">{t.title}</p>
              {t.message && <p className="mt-0.5 text-xs text-muted">{t.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              className="text-xs text-muted hover:text-ink"
              aria-label="Tutup notifikasi"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
