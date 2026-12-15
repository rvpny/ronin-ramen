import { menu, sides } from './ramenData.js'

export const categories = ['Semua', 'Ramen', 'Sampingan', 'Minuman', 'Dessert']

export const extras = [
  { id: 'egg', name: 'Telur Ajitama', price: 8000 },
  { id: 'chashu', name: 'Chashu Ekstra', price: 18000 },
  { id: 'nori', name: 'Nori', price: 5000 },
  { id: 'corn', name: 'Jagung Bakar', price: 6000 },
]

const ramenProducts = menu.map((m, i) => ({
  id: m.id,
  name: m.name,
  category: 'Ramen',
  price: m.price,
  desc: m.toppings,
  detail: `${m.style}. Kuah ${m.broth.toLowerCase()}, mie ${m.noodle.toLowerCase()}. Disajikan panas dengan topping lengkap.`,
  spice: m.spice,
  tag: m.tag,
  stock: [18, 9, 14, 7, 5, 11][i],
  popular: i < 3,
}))

const sideProducts = sides.map((s, i) => ({
  id: ['side-gyoza', 'side-karaage', 'side-egg', 'side-chashu'][i],
  name: s.name,
  category: 'Sampingan',
  price: s.price,
  desc: s.desc,
  detail: 'Disiapkan saat pesanan masuk, bukan dipanaskan ulang. Porsi cukup untuk 1–2 orang.',
  spice: 0,
  tag: 'Sampingan',
  stock: [20, 16, 30, 12][i],
  popular: i === 0,
}))

const drinkProducts = [
  {
    id: 'drink-barley',
    name: 'Es Teh Barley',
    category: 'Minuman',
    price: 18000,
    desc: 'Teh barley dingin, tanpa gula tambahan.',
    detail: 'Diseduh pagi hari, disajikan dingin. Peredam pedas paling jujur.',
    spice: 0, tag: 'Dingin', stock: 40, popular: true,
  },
  {
    id: 'drink-matcha',
    name: 'Matcha Latte',
    category: 'Minuman',
    price: 32000,
    desc: 'Matcha Uji, susu oat, sedikit madu.',
    detail: 'Dikocok tangan saat dipesan. Bisa panas atau dingin.',
    spice: 0, tag: 'Favorit', stock: 22, popular: true,
  },
  {
    id: 'drink-yuzu',
    name: 'Yuzu Soda',
    category: 'Minuman',
    price: 28000,
    desc: 'Soda, yuzu segar, sedikit madu.',
    detail: 'Asam segar dari yuzu asli, bukan sirup. Paling enak sebelum makan.',
    spice: 0, tag: 'Segar', stock: 18, popular: false,
  },
  {
    id: 'drink-ramune',
    name: 'Ramune',
    category: 'Minuman',
    price: 25000,
    desc: 'Soda Jepang klasik, botol kelereng.',
    detail: 'Soda original dalam botol kaca dengan kelereng. Tersedia juga rasa lychee.',
    spice: 0, tag: 'Klasik', stock: 0, popular: false,
  },
]

const dessertProducts = [
  {
    id: 'dessert-mochi',
    name: 'Mochi Matcha',
    category: 'Dessert',
    price: 26000,
    desc: 'Dua biji, isi kacang merah.',
    detail: 'Dibuat pagi ini. Kenyal lembut, taburan matcha pahit manis.',
    spice: 0, tag: 'Manis', stock: 14, popular: true,
  },
  {
    id: 'dessert-dorayaki',
    name: 'Dorayaki',
    category: 'Dessert',
    price: 24000,
    desc: 'Pancake Jepang, isi pasta kacang merah.',
    detail: 'Dipanggang saat dipesan, isi kacang merah buatan sendiri.',
    spice: 0, tag: 'Klasik', stock: 9, popular: false,
  },
  {
    id: 'dessert-pudding',
    name: 'Pudding Susu',
    category: 'Dessert',
    price: 22000,
    desc: 'Puding lembut, saus karamel.',
    detail: 'Susu segar dan vanila asli. Saus karamel dimasak setiap hari.',
    spice: 0, tag: 'Dingin', stock: 7, popular: false,
  },
]

export const products = [...ramenProducts, ...sideProducts, ...drinkProducts, ...dessertProducts]

export const getProduct = (id) => products.find((p) => p.id === id)

export const paymentMethods = [
  { id: 'qris', name: 'QRIS', desc: 'Semua e-wallet & m-banking', icon: 'qris' },
  { id: 'va', name: 'Virtual Account', desc: 'BCA · Mandiri · BNI · BRI', icon: 'va' },
  { id: 'gopay', name: 'GoPay', desc: 'Saldo atau cicilan', icon: 'wallet' },
  { id: 'ovo', name: 'OVO', desc: 'Saldo OVO', icon: 'wallet' },
  { id: 'cod', name: 'Bayar di Tempat', desc: 'Tunai atau kartu saat ambil', icon: 'cash' },
]
