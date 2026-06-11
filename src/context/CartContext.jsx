import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { PRODUCTS } from '../data/products';
import { DISCOUNT_CODES } from '../data/discounts';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, name: '' });
  const toastTimer = useRef(null);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const showToast = useCallback((name) => {
    setToast({ show: true, name });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast({ show: false, name: '' }), 2200);
  }, []);

  const addToCart = useCallback((productId) => {
    const p = PRODUCTS.find(x => x.id === productId);
    if (!p) return;
    setCart(prev => {
      const existing = prev.find(x => x.id === productId);
      if (existing) return prev.map(x => x.id === productId ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { ...p, qty: 1 }];
    });
    showToast(p.name);
  }, [showToast]);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(x => x.id !== id));
  }, []);

  const updateQty = useCallback((id, val) => {
    const n = parseInt(val);
    if (isNaN(n) || n < 1) return;
    setCart(prev => prev.map(x => x.id === id ? { ...x, qty: n } : x));
  }, []);

  const changeQty = useCallback((id, delta) => {
    setCart(prev => prev.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty + delta) } : x));
  }, []);

  const applyDiscount = useCallback((code) => {
    const upper = code.trim().toUpperCase();
    const found = DISCOUNT_CODES[upper];
    if (found) {
      setAppliedDiscount({ code: upper, ...found });
      return { success: true, label: found.label };
    }
    setAppliedDiscount(null);
    return { success: false };
  }, []);

  const calcTotals = useCallback(() => {
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    let discount = 0;
    if (appliedDiscount && subtotal > 0) {
      discount = appliedDiscount.type === 'pct'
        ? subtotal * appliedDiscount.value / 100
        : Math.min(appliedDiscount.value, subtotal);
    }
    const afterDiscount = subtotal - discount;
    const tax = afterDiscount * 0.13;
    return { subtotal, discount, tax, total: afterDiscount + tax };
  }, [cart, appliedDiscount]);

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{
      cart, isOpen, toast, totalItems, appliedDiscount, calcTotals,
      openCart, closeCart, addToCart, removeFromCart, updateQty, changeQty, applyDiscount,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
