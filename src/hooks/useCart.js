import { useEffect, useState } from 'react';

const STORAGE_KEY = 'merak-bag';
const BENEFIT_KEY = 'merak-benefit';
const loadBenefit = () => {
  try { return localStorage.getItem(BENEFIT_KEY) === 'MERAK10'; } catch { return false; }
};

const loadCart = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(stored)
      ? stored.filter((item) => item && typeof item.key === 'string' && typeof item.name === 'string' && typeof item.image === 'string' && Number.isFinite(item.price) && item.price > 0 && Number.isInteger(item.qty) && item.qty > 0 && item.qty <= 99)
      : [];
  } catch {
    return [];
  }
};

export default function useCart() {
  const [cart, setCart] = useState(loadCart);
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(loadBenefit);
  const [codeError, setCodeError] = useState('');

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch { /* Storage may be unavailable. */ }
  }, [cart]);
  useEffect(() => {
    try {
      if (discount) localStorage.setItem(BENEFIT_KEY, 'MERAK10');
      else localStorage.removeItem(BENEFIT_KEY);
    } catch { /* Storage may be unavailable. */ }
  }, [discount]);

  const count = cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = cart.reduce((n, i) => n + i.qty * i.price, 0);
  const saving = discount ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= 2500 || !subtotal ? 0 : 150;
  const total = subtotal - saving + shipping;

  const addToCart = (product, sizeIndex) => {
    const key = `${product.id}-${sizeIndex}`;
    const price = product.price * (sizeIndex + 1);
    setCart((current) => (
      current.some((item) => item.key === key)
        ? current.map((item) => (item.key === key ? { ...item, qty: item.qty + 1 } : item))
        : [...current, { key, productId: product.id, name: product.name, portion: product.sizes[sizeIndex], image: product.image, price, qty: 1 }]
    ));
  };

  const changeQty = (key, delta) => {
    setCart((current) => current.map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item)).filter((item) => item.qty > 0));
  };

  const removeItem = (key) => setCart((current) => current.filter((item) => item.key !== key));

  const clearCart = () => { setCart([]); setDiscount(false); setCode(''); setCodeError(''); };

  const applyCode = (event) => {
    event.preventDefault();
    const ok = code.trim().toUpperCase() === 'MERAK10';
    if (ok) setDiscount(true);
    setCodeError(ok ? 'Welcome benefit applied.' : 'Please enter MERAK10 for the welcome benefit.');
  };

  const acceptBenefit = () => {
    setDiscount(true);
    setCode('MERAK10');
    setCodeError('Welcome benefit applied.');
  };

  return { cart, count, subtotal, saving, shipping, total, code, setCode, codeError, applyCode, addToCart, changeQty, removeItem, clearCart, acceptBenefit };
}
