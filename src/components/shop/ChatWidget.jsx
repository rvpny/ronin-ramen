import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

const adminReplies = [
  'Halo! Ada yang bisa kami bantu?',
  'Untuk reservasi hari ini masih ada meja kosong jam 19.00.',
  'Rekomendasi chef hari ini: Tonkotsu Hitam, kuahnya baru matang.',
  'Pesanan kamu bisa dipantau di halaman keranjang, ya.',
  'Terima kasih! Kalau ada pertanyaan lain, chat saja.',
]

const initialMessages = [
  { from: 'admin', text: 'Halo, selamat datang di Ronin Ramen 🍜', time: '11:02' },
  { from: 'admin', text: 'Meja untuk malam ini masih tersedia. Mau tanya apa dulu?', time: '11:02' },
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(initialMessages)
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const replyIdx = useRef(0)
  const listRef = useRef(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, typing, open])

  const send = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    setMessages((m) => [...m, { from: 'me', text, time: now }])
    setDraft('')
    setTyping(true)
    setTimeout(() => {
      const reply = adminReplies[replyIdx.current % adminReplies.length]
      replyIdx.current += 1
      setTyping(false)
      setMessages((m) => [...m, { from: 'admin', text: reply, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) }])
    }, 1400)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-panel"
        className="fixed right-4 bottom-4 z-[65] inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-bone shadow-lg transition-transform hover:-translate-y-0.5"
      >
        {open ? <X className="size-4" /> : <MessageCircle className="size-4" />}
        {open ? 'Tutup chat' : 'Chat admin'}
        {!open && <span className="size-2 rounded-full bg-[#8fbf5f]" aria-label="admin online" />}
      </button>

      {open && (
        <div
          id="chat-panel"
          className="fixed right-4 bottom-[4.6rem] z-[65] flex h-[min(70vh,460px)] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl border border-hairline bg-bone shadow-2xl"
        >
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-bone">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-full bg-vermilion font-display text-sm">R</span>
              <div>
                <p className="text-sm font-semibold leading-tight">Admin Ronin</p>
                <p className="text-[11px] text-bone/60">Online · balas cepat</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Tutup chat" className="text-bone/70 hover:text-bone">
              <X className="size-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${
                  m.from === 'me'
                    ? 'rounded-br-sm bg-vermilion text-bone'
                    : 'rounded-bl-sm border border-hairline bg-white/60 text-ink'
                }`}>
                  <p>{m.text}</p>
                  <p className={`mt-1 text-[10px] ${m.from === 'me' ? 'text-bone/60' : 'text-muted'}`}>{m.time}</p>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-hairline bg-white/60 px-4 py-3 text-sm text-muted">
                  <span className="inline-flex gap-1">
                    <span className="size-1.5 animate-bounce rounded-full bg-muted" />
                    <span className="size-1.5 animate-bounce rounded-full bg-muted [animation-delay:.15s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-muted [animation-delay:.3s]" />
                  </span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={send} className="flex items-center gap-2 border-t border-hairline p-3">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Tulis pesan…"
              aria-label="Pesan chat"
              className="min-w-0 flex-1 rounded-full border border-hairline bg-transparent px-4 py-2.5 text-sm outline-none focus:border-vermilion"
            />
            <button
              type="submit"
              aria-label="Kirim pesan"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-vermilion text-bone transition-colors hover:bg-vermilion-dark"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
