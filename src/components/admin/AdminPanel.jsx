import { useMemo, useState } from 'react'
import {
  LayoutDashboard, Package, ShoppingBag, Users, Settings, Bell, Store,
  Plus, Pencil, Trash2, X, TrendingUp,
} from 'lucide-react'
import { adminStats, salesChart, orders as seedOrders, customers } from '../../data/adminData.js'
import { products as seedProducts } from '../../data/catalog.js'
import { useShop } from '../../context/ShopContext.jsx'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'produk', label: 'Produk', icon: Package },
  { id: 'pesanan', label: 'Pesanan', icon: ShoppingBag },
  { id: 'pelanggan', label: 'Pelanggan', icon: Users },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
]

const statusStyle = {
  Baru: 'bg-vermilion/10 text-vermilion',
  Diproses: 'bg-amber-500/15 text-amber-700',
  Dikirim: 'bg-sky-600/10 text-sky-700',
  Selesai: 'bg-[#5C6B3C]/15 text-[#4a5730]',
}

function StatCards() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {adminStats.map((s) => (
        <div key={s.label} className="rounded-xl border border-hairline bg-white/60 p-4">
          <p className="text-xs font-medium text-muted">{s.label}</p>
          <div className="mt-1 flex items-end justify-between gap-2">
            <p className="font-display text-2xl leading-none">{s.value}</p>
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${s.up ? 'bg-[#5C6B3C]/15 text-[#4a5730]' : 'bg-vermilion/10 text-vermilion'}`}>
              {s.up && <TrendingUp className="size-3" />}{s.delta}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function SalesChart() {
  const max = Math.max(...salesChart.map((d) => d.value))
  return (
    <div className="rounded-xl border border-hairline bg-white/60 p-5">
      <div className="mb-5 flex items-baseline justify-between">
        <div>
          <h2 className="font-display text-lg uppercase">Penjualan minggu ini</h2>
          <p className="text-xs text-muted">Total {rupiah(14_500_000)} · mock data</p>
        </div>
        <span className="rounded-full border border-hairline px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-muted">7 hari</span>
      </div>
      <div className="flex h-40 items-end gap-2 sm:gap-3" role="img" aria-label="Grafik penjualan mingguan (data contoh)">
        {salesChart.map((d) => (
          <div key={d.label} className="group flex flex-1 flex-col items-center gap-2">
            <span className="text-[10px] font-medium text-muted opacity-0 transition-opacity group-hover:opacity-100">{d.total}</span>
            <div
              className="w-full rounded-t-md bg-vermilion/80 transition-colors group-hover:bg-vermilion"
              style={{ height: `${(d.value / max) * 100}%` }}
            />
            <span className="text-[10px] font-medium text-muted">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DashboardView({ orders }) {
  return (
    <div className="space-y-4">
      <StatCards />
      <div className="grid gap-4 xl:grid-cols-[1.2fr_.8fr]">
        <SalesChart />
        <div className="rounded-xl border border-hairline bg-white/60 p-5">
          <h2 className="mb-3 font-display text-lg uppercase">Pesanan terbaru</h2>
          <ul className="divide-y divide-hairline text-sm">
            {orders.slice(0, 5).map((o) => (
              <li key={o.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{o.id} · {o.customer}</p>
                  <p className="truncate text-xs text-muted">{o.items}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-xs font-semibold tabular-nums">{rupiah(o.total)}</p>
                  <span className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusStyle[o.status]}`}>{o.status}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function ProductsView({ notify }) {
  const [items, setItems] = useState(seedProducts)
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState(null)

  const openEdit = (p) => { setEditing(p.id); setDraft({ ...p }) }
  const openNew = () => {
    setEditing('new')
    setDraft({ id: 'new-' + Date.now(), name: '', category: 'Ramen', price: 0, stock: 0, tag: 'Baru', desc: '' })
  }
  const close = () => { setEditing(null); setDraft(null) }
  const save = (e) => {
    e.preventDefault()
    if (editing === 'new') setItems((s) => [draft, ...s])
    else setItems((s) => s.map((p) => (p.id === draft.id ? draft : p)))
    notify(editing === 'new' ? 'Produk ditambahkan' : 'Produk diperbarui', draft.name, 'success')
    close()
  }
  const remove = (p) => {
    setItems((s) => s.filter((x) => x.id !== p.id))
    notify('Produk dihapus', p.name, 'error')
  }
  const toggleStock = (p) => {
    setItems((s) => s.map((x) => (x.id === p.id ? { ...x, stock: x.stock > 0 ? 0 : 12 } : x)))
  }

  return (
    <div className="rounded-xl border border-hairline bg-white/60">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline p-4">
        <div>
          <h2 className="font-display text-lg uppercase">Manajemen produk</h2>
          <p className="text-xs text-muted">{items.length} produk · perubahan hanya di sesi ini (mock)</p>
        </div>
        <button type="button" onClick={openNew} className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bone hover:bg-vermilion">
          <Plus className="size-3.5" /> Tambah produk
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-[10px] tracking-widest text-muted uppercase">
            <tr className="border-b border-hairline">
              <th className="px-4 py-2.5 font-semibold">Produk</th>
              <th className="px-4 py-2.5 font-semibold">Kategori</th>
              <th className="px-4 py-2.5 font-semibold">Harga</th>
              <th className="px-4 py-2.5 font-semibold">Stok</th>
              <th className="px-4 py-2.5 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {items.map((p) => (
              <tr key={p.id} className="hover:bg-ink/[.02]">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink/5 text-sm">🍜</span>
                    <span className="font-medium">{p.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">{p.category}</td>
                <td className="px-4 py-3 tabular-nums">{rupiah(p.price)}</td>
                <td className="px-4 py-3">
                  <button type="button" onClick={() => toggleStock(p)} className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${p.stock === 0 ? 'bg-ink text-bone' : p.stock < 8 ? 'bg-vermilion/10 text-vermilion' : 'bg-[#5C6B3C]/15 text-[#4a5730]'}`}>
                    {p.stock === 0 ? 'Habis' : `${p.stock} porsi`}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => openEdit(p)} aria-label={`Edit ${p.name}`} className="grid size-8 place-items-center rounded-lg border border-hairline hover:border-vermilion hover:text-vermilion"><Pencil className="size-3.5" /></button>
                    <button type="button" onClick={() => remove(p)} aria-label={`Hapus ${p.name}`} className="grid size-8 place-items-center rounded-lg border border-hairline hover:border-vermilion hover:text-vermilion"><Trash2 className="size-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {draft && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4 backdrop-blur-[2px]">
          <form onSubmit={save} className="w-full max-w-md rounded-2xl border border-hairline bg-bone p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-xl uppercase">{editing === 'new' ? 'Tambah produk' : 'Edit produk'}</h3>
              <button type="button" onClick={close} aria-label="Tutup" className="text-muted hover:text-ink"><X className="size-4" /></button>
            </div>
            <div className="grid gap-3">
              <label className="grid gap-1 text-sm font-semibold">Nama
                <input required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion" />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-1 text-sm font-semibold">Kategori
                  <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} className="rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion">
                    {['Ramen', 'Sampingan', 'Minuman', 'Dessert'].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <label className="grid gap-1 text-sm font-semibold">Harga
                  <input required type="number" min="0" value={draft.price} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} className="rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion" />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-1 text-sm font-semibold">Stok
                  <input required type="number" min="0" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })} className="rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion" />
                </label>
                <label className="grid gap-1 text-sm font-semibold">Label
                  <input value={draft.tag} onChange={(e) => setDraft({ ...draft, tag: e.target.value })} className="rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion" />
                </label>
              </div>
              <label className="grid gap-1 text-sm font-semibold">Deskripsi
                <textarea rows="2" value={draft.desc} onChange={(e) => setDraft({ ...draft, desc: e.target.value })} className="resize-none rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion" />
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={close} className="rounded-full border border-hairline px-4 py-2 text-xs font-semibold hover:border-ink/40">Batal</button>
              <button type="submit" className="rounded-full bg-vermilion px-5 py-2 text-xs font-semibold text-bone hover:bg-vermilion-dark">Simpan</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

function OrdersView({ orders, setOrders, notify }) {
  const [filter, setFilter] = useState('Semua')
  const tabs = ['Semua', 'Baru', 'Diproses', 'Dikirim', 'Selesai']
  const list = filter === 'Semua' ? orders : orders.filter((o) => o.status === filter)

  const advance = (o) => {
    const next = { Baru: 'Diproses', Diproses: 'Dikirim', Dikirim: 'Selesai', Selesai: 'Selesai' }[o.status]
    setOrders((s) => s.map((x) => (x.id === o.id ? { ...x, status: next } : x)))
    notify('Status pesanan diperbarui', `${o.id} → ${next}`, 'info')
  }

  return (
    <div className="rounded-xl border border-hairline bg-white/60">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline p-4">
        <div>
          <h2 className="font-display text-lg uppercase">Pesanan</h2>
          <p className="text-xs text-muted">Klik status untuk memajukan alur (mock)</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => (
            <button key={t} type="button" onClick={() => setFilter(t)} aria-pressed={filter === t} className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${filter === t ? 'border-ink bg-ink text-bone' : 'border-hairline text-muted hover:border-ink/40'}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="text-[10px] tracking-widest text-muted uppercase">
            <tr className="border-b border-hairline">
              <th className="px-4 py-2.5 font-semibold">ID</th>
              <th className="px-4 py-2.5 font-semibold">Pelanggan</th>
              <th className="px-4 py-2.5 font-semibold">Item</th>
              <th className="px-4 py-2.5 font-semibold">Total</th>
              <th className="px-4 py-2.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {list.map((o) => (
              <tr key={o.id} className="hover:bg-ink/[.02]">
                <td className="px-4 py-3 font-semibold">{o.id}</td>
                <td className="px-4 py-3">
                  <p>{o.customer}</p>
                  <p className="text-xs text-muted">{o.channel} · {o.time}</p>
                </td>
                <td className="max-w-40 truncate px-4 py-3 text-muted">{o.items}</td>
                <td className="px-4 py-3 tabular-nums">{rupiah(o.total)}</td>
                <td className="px-4 py-3">
                  <button type="button" onClick={() => advance(o)} className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyle[o.status]}`}>{o.status}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function CustomersView() {
  return (
    <div className="rounded-xl border border-hairline bg-white/60">
      <div className="border-b border-hairline p-4">
        <h2 className="font-display text-lg uppercase">Pelanggan</h2>
        <p className="text-xs text-muted">{customers.length} data contoh</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="text-[10px] tracking-widest text-muted uppercase">
            <tr className="border-b border-hairline">
              <th className="px-4 py-2.5 font-semibold">Nama</th>
              <th className="px-4 py-2.5 font-semibold">Email</th>
              <th className="px-4 py-2.5 font-semibold">Pesanan</th>
              <th className="px-4 py-2.5 font-semibold">Belanja</th>
              <th className="px-4 py-2.5 font-semibold">Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {customers.map((c) => (
              <tr key={c.email} className="hover:bg-ink/[.02]">
                <td className="px-4 py-3">
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-muted">Sejak {c.joined}</p>
                </td>
                <td className="px-4 py-3 text-muted">{c.email}</td>
                <td className="px-4 py-3 tabular-nums">{c.orders}</td>
                <td className="px-4 py-3 tabular-nums">{rupiah(c.spent)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${c.tier === 'Gold' ? 'bg-amber-400/20 text-amber-700' : c.tier === 'Silver' ? 'bg-slate-300/40 text-slate-700' : 'bg-orange-300/20 text-orange-800'}`}>{c.tier}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SettingsView({ notify }) {
  const [saved, setSaved] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setSaved(true)
    notify('Pengaturan disimpan', 'Perubahan hanya berlaku di sesi ini', 'success')
  }
  return (
    <form onSubmit={submit} className="grid max-w-2xl gap-4 rounded-xl border border-hairline bg-white/60 p-5">
      <div>
        <h2 className="font-display text-lg uppercase">Pengaturan toko</h2>
        <p className="text-xs text-muted">Mock form · tidak ada yang disimpan ke server</p>
      </div>
      <label className="grid gap-1 text-sm font-semibold">Nama toko
        <input defaultValue="Ronin Ramen" className="rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold">Jam buka
          <input defaultValue="11.00" className="rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion" />
        </label>
        <label className="grid gap-1 text-sm font-semibold">Jam tutup
          <input defaultValue="22.00" className="rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion" />
        </label>
      </div>
      <label className="grid gap-1 text-sm font-semibold">Alamat
        <textarea rows="2" defaultValue="Jl. Senopati No. 17, Kebayoran Baru, Jakarta Selatan 12190" className="resize-none rounded-lg border border-hairline bg-transparent px-3 py-2 font-normal outline-none focus:border-vermilion" />
      </label>
      <div className="flex items-center gap-3">
        <button type="submit" className="rounded-full bg-vermilion px-5 py-2.5 text-xs font-semibold text-bone hover:bg-vermilion-dark">Simpan perubahan</button>
        {saved && <span className="text-xs font-medium text-[#4a5730]">Tersimpan (mock)</span>}
      </div>
    </form>
  )
}

export default function AdminPanel() {
  const [view, setView] = useState('dashboard')
  const [orders, setOrders] = useState(seedOrders)
  const [bellOpen, setBellOpen] = useState(false)
  const { notify, notifs, unread, markAllRead } = useShop()

  const title = useMemo(() => navItems.find((n) => n.id === view)?.label, [view])

  return (
    <div className="min-h-dvh bg-[#efe9dd] text-ink lg:flex">
      {/* Sidebar */}
      <aside className="bg-ink text-bone lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0">
        <div className="flex items-center justify-between gap-3 px-5 py-4 lg:block lg:py-6">
          <a href="#atas" className="inline-flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-md bg-vermilion font-display text-sm">R</span>
            <span className="font-display text-lg tracking-wide uppercase">Ronin Admin</span>
          </a>
          <a href="#atas" className="inline-flex items-center gap-1.5 rounded-full border border-bone/20 px-3 py-1.5 text-[11px] font-medium text-bone/70 hover:border-bone/50 hover:text-bone lg:mt-4">
            <Store className="size-3.5" /> Lihat toko
          </a>
        </div>
        <nav className="flex gap-1 overflow-x-auto border-t border-bone/10 p-2 lg:mt-4 lg:flex-col lg:gap-0.5 lg:border-0 lg:p-3" aria-label="Admin">
          {navItems.map((n) => {
            const Icon = n.icon
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setView(n.id)}
                aria-current={view === n.id ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${view === n.id ? 'bg-bone/10 text-bone' : 'text-bone/55 hover:bg-bone/5 hover:text-bone'}`}
              >
                <Icon className="size-4" /> {n.label}
              </button>
            )
          })}
        </nav>
        <div className="hidden px-5 pb-6 pt-4 lg:block">
          <p className="rounded-lg border border-bone/10 bg-bone/5 p-3 text-[11px] leading-relaxed text-bone/50">
            Panel admin ini adalah <strong className="text-bone/80">UI demo</strong>. Semua data mock, tidak ada backend.
          </p>
        </div>
      </aside>

      {/* Main */}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-hairline bg-[#efe9dd]/90 px-4 py-3 backdrop-blur sm:px-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">Admin · Ronin Ramen</p>
            <h1 className="font-display text-xl uppercase leading-none">{title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setBellOpen((v) => !v)}
                aria-expanded={bellOpen}
                aria-label={`Notifikasi, ${unread} belum dibaca`}
                className="relative grid size-9 place-items-center rounded-full border border-hairline bg-white/60 hover:border-ink/40"
              >
                <Bell className="size-4" />
                {unread > 0 && (
                  <span className="absolute -top-1 -right-1 grid size-4.5 min-w-[18px] place-items-center rounded-full bg-vermilion px-1 text-[9px] font-bold text-bone">{unread}</span>
                )}
              </button>
              {bellOpen && (
                <div className="absolute right-0 z-40 mt-2 w-[min(88vw,340px)] rounded-xl border border-hairline bg-bone shadow-2xl">
                  <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
                    <p className="text-sm font-semibold">Notifikasi</p>
                    <button type="button" onClick={markAllRead} className="text-[11px] font-medium text-vermilion hover:underline">Tandai semua</button>
                  </div>
                  <ul className="max-h-72 divide-y divide-hairline overflow-y-auto">
                    {notifs.map((n) => (
                      <li key={n.id} className={`px-4 py-3 text-sm ${n.read ? 'opacity-60' : ''}`}>
                        <div className="flex items-start gap-2">
                          {!n.read && <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-vermilion" aria-hidden="true" />}
                          <div>
                            <p className="font-medium leading-snug">{n.title}</p>
                            <p className="mt-0.5 text-xs text-muted">{n.message}</p>
                            <p className="mt-1 text-[10px] text-muted/70">{n.time}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <span className="grid size-9 place-items-center rounded-full bg-ink text-xs font-bold text-bone" title="Admin">AD</span>
          </div>
        </header>

        <div className="p-4 sm:p-6">
          {view === 'dashboard' && <DashboardView orders={orders} />}
          {view === 'produk' && <ProductsView notify={notify} />}
          {view === 'pesanan' && <OrdersView orders={orders} setOrders={setOrders} notify={notify} />}
          {view === 'pelanggan' && <CustomersView />}
          {view === 'pengaturan' && <SettingsView notify={notify} />}
        </div>
      </div>
    </div>
  )
}
