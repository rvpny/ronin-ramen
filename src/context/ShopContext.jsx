import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { initialNotifications } from '../data/adminData.js'

const ShopContext = createContext(null)

// oxlint-disable-next-line react/only-export-components -- hook tinggal bersama provider-nya
export const useShop = () => useContext(ShopContext)

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const [notifs, setNotifs] = useState(initialNotifications)
  const seq = useRef(0)

  const dismissToast = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const notify = useCallback((title, message = '', tone = 'info') => {
    const id = ++seq.current
    setToasts((t) => [...t, { id, title, message, tone }])
    setTimeout(() => dismissToast(id), 4600)
  }, [dismissToast])

  const pushNotif = useCallback((title, message) => {
    setNotifs((n) => [
      { id: Date.now(), title, message, time: 'baru saja', read: false },
      ...n,
    ])
    notify(title, message, 'success')
  }, [notify])

  const markAllRead = useCallback(() => {
    setNotifs((n) => n.map((x) => ({ ...x, read: true })))
  }, [])

  const addToCart = useCallback((product, qty = 1, selectedExtras = []) => {
    const extrasKey = selectedExtras.map((e) => e.id).sort().join(',')
    const key = `${product.id}|${extrasKey}`
    const extrasPrice = selectedExtras.reduce((s, e) => s + e.price, 0)
    setCart((prev) => {
      const found = prev.find((l) => l.key === key)
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
      return [...prev, {
        key,
        id: product.id,
        name: product.name,
        price: product.price + extrasPrice,
        qty,
        extras: selectedExtras,
      }]
    })
    notify('Masuk keranjang', `${product.name} × ${qty}`, 'success')
  }, [notify])

  const updateQty = useCallback((key, delta) => {
    setCart((prev) => prev.flatMap((l) => {
      if (l.key !== key) return [l]
      const qty = l.qty + delta
      return qty <= 0 ? [] : [{ ...l, qty }]
    }))
  }, [])

  const removeLine = useCallback((key) => {
    setCart((prev) => prev.filter((l) => l.key !== key))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const count = cart.reduce((s, l) => s + l.qty, 0)
  const subtotal = cart.reduce((s, l) => s + l.qty * l.price, 0)
  const unread = notifs.filter((n) => !n.read).length

  const value = useMemo(() => ({
    cart, count, subtotal, cartOpen, setCartOpen,
    addToCart, updateQty, removeLine, clearCart,
    toasts, notify, dismissToast,
    notifs, unread, pushNotif, markAllRead,
  }), [cart, count, subtotal, cartOpen, addToCart, updateQty, removeLine, clearCart, toasts, notify, dismissToast, notifs, unread, pushNotif, markAllRead])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
