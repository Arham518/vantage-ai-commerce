import { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react';
import { byId, priceOf } from '../data/products.js';

const Ctx = createContext(null);
const KEY = 'vantage-state-v1';

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; }
}
const init = load() || { cart: [{ id: 'p1', color: 'Sand', size: 'M', qty: 1 }, { id: 'p2', color: 'Brass', size: '', qty: 1 }], wish: ['p3'], user: null };

function reducer(s, a) {
  switch (a.type) {
    case 'add': {
      const i = s.cart.findIndex((c) => c.id === a.item.id && c.color === a.item.color && c.size === a.item.size);
      const cart = [...s.cart];
      if (i >= 0) cart[i] = { ...cart[i], qty: Math.min(cart[i].qty + (a.item.qty || 1), byId(a.item.id).stock || 1) };
      else cart.push({ qty: 1, ...a.item });
      return { ...s, cart };
    }
    case 'qty': return { ...s, cart: s.cart.map((c, i) => (i === a.i ? { ...c, qty: Math.max(1, Math.min(a.qty, byId(c.id).stock || 1)) } : c)) };
    case 'remove': return { ...s, cart: s.cart.filter((_, i) => i !== a.i) };
    case 'clear': return { ...s, cart: [] };
    case 'wish': return { ...s, wish: s.wish.includes(a.id) ? s.wish.filter((x) => x !== a.id) : [...s.wish, a.id] };
    case 'login': return { ...s, user: a.user };
    case 'logout': return { ...s, user: null };
    default: return s;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, init);
  const [toasts, setToasts] = useState([]);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)); }, [state]);
  const toast = useCallback((type, title, text) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, type, title, text }]);
    if (type !== 'error') setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
  }, []);
  const dismiss = (id) => setToasts((t) => t.filter((x) => x.id !== id));
  const value = useMemo(() => {
    const lines = state.cart.map((c) => ({ ...c, p: byId(c.id) }));
    const subtotal = lines.filter((l) => l.p.stock > 0).reduce((n, l) => n + priceOf(l.p) * l.qty, 0);
    return {
      ...state, dispatch, toast, toasts, dismiss, lines, subtotal,
      count: state.cart.reduce((n, c) => n + c.qty, 0),
      addToCart: (item) => { dispatch({ type: 'add', item }); toast('success', 'Added to cart', `${byId(item.id).name}${item.size ? ', size ' + item.size : ''}`); },
    };
  }, [state, toasts, toast]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useStore = () => useContext(Ctx);
