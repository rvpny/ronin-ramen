export const adminStats = [
  { label: 'Penjualan hari ini', value: 'Rp 4.860.000', delta: '+12,4%', up: true, icon: 'sales' },
  { label: 'Pesanan baru', value: '23', delta: '+5', up: true, icon: 'orders' },
  { label: 'Pelanggan', value: '1.284', delta: '+18', up: true, icon: 'customers' },
  { label: 'Produk aktif', value: '17', delta: '2 stok tipis', up: false, icon: 'products' },
]

export const salesChart = [
  { label: 'Sen', value: 34, total: '1,2 jt' },
  { label: 'Sel', value: 46, total: '1,6 jt' },
  { label: 'Rab', value: 39, total: '1,4 jt' },
  { label: 'Kam', value: 58, total: '2,1 jt' },
  { label: 'Jum', value: 72, total: '2,6 jt' },
  { label: 'Sab', value: 92, total: '3,3 jt' },
  { label: 'Min', value: 64, total: '2,3 jt' },
]

export const orders = [
  { id: 'RN-1042', customer: 'Dewi Lestari', items: 'Tonkotsu Hitam × 2, Gyoza', total: 164000, status: 'Baru', time: '12:04', channel: 'Dine-in' },
  { id: 'RN-1041', customer: 'Budi Hartono', items: 'Miso Bakar × 1, Es Teh Barley', total: 80000, status: 'Diproses', time: '11:52', channel: 'Delivery' },
  { id: 'RN-1040', customer: 'Sari Wulandari', items: 'Ronin Shoyu × 1, Mochi Matcha', total: 84000, status: 'Dikirim', time: '11:31', channel: 'Delivery' },
  { id: 'RN-1039', customer: 'Andi Pratama', items: 'Api Jakarta × 2, Karaage', total: 160000, status: 'Selesai', time: '10:47', channel: 'Dine-in' },
  { id: 'RN-1038', customer: 'Maya Kusuma', items: 'Tsukemen Dingin × 1', total: 66000, status: 'Selesai', time: '10:12', channel: 'Takeaway' },
  { id: 'RN-1037', customer: 'Rizky Saputra', items: 'Veggie Dashi × 2, Dorayaki', total: 132000, status: 'Selesai', time: '09:58', channel: 'Dine-in' },
]

export const customers = [
  { name: 'Dewi Lestari', email: 'dewi.l@mail.com', orders: 14, spent: 1240000, tier: 'Gold', joined: 'Jan 2025' },
  { name: 'Budi Hartono', email: 'budi.h@mail.com', orders: 9, spent: 780000, tier: 'Silver', joined: 'Mar 2025' },
  { name: 'Sari Wulandari', email: 'sari.w@mail.com', orders: 22, spent: 2140000, tier: 'Gold', joined: 'Nov 2024' },
  { name: 'Andi Pratama', email: 'andi.p@mail.com', orders: 4, spent: 310000, tier: 'Bronze', joined: 'Ags 2026' },
  { name: 'Maya Kusuma', email: 'maya.k@mail.com', orders: 7, spent: 540000, tier: 'Silver', joined: 'Feb 2026' },
  { name: 'Rizky Saputra', email: 'rizky.s@mail.com', orders: 11, spent: 920000, tier: 'Silver', joined: 'Des 2025' },
]

export const initialNotifications = [
  { id: 1, title: 'Pesanan baru RN-1042', message: 'Dewi Lestari · 2 item · Rp 164.000', time: '2 mnt lalu', read: false },
  { id: 2, title: 'Stok menipis', body: '', message: 'Tsukemen Dingin tersisa 5 porsi', time: '18 mnt lalu', read: false },
  { id: 3, title: 'Pembayaran diterima', message: 'RN-1041 · Virtual Account BCA', time: '34 mnt lalu', read: true },
  { id: 4, title: 'Ulasan baru', message: 'Sari W. memberi 5★ untuk Tonkotsu Hitam', time: '1 jam lalu', read: true },
]
