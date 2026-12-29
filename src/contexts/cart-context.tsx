'use client';

import Link from 'next/link';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Alert, Button, Snackbar } from '@mui/material';

import type { Product } from 'src/types/product';
import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------

export type CartItem = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  fabric: string;
  image: string;
  price: number;
  color: string;
  colorName: string;
  size: string;
  quantity: number;
};

type AddOptions = { color?: string; colorName?: string; size?: string; quantity?: number };

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (product: Product, options?: AddOptions) => void;
  removeItem: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'nesta-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved) as CartItem[]);
    } catch {
      // ignore corrupted storage
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  const addItem = useCallback((product: Product, options?: AddOptions) => {
    const color = options?.color ?? product.colors[0];
    const colorName = options?.colorName ?? product.colorNames[0] ?? product.fabric;
    const size = options?.size ?? product.sizes[Math.min(1, product.sizes.length - 1)];
    const quantity = options?.quantity ?? 1;
    const key = `${product.slug}|${color}|${size}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          fabric: product.fabric,
          image: product.image,
          price: product.price,
          color,
          colorName,
          size,
          quantity,
        },
      ];
    });
    setToast(`${product.name} به سبد خرید اضافه شد`);
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    setItems((prev) =>
      quantity < 1
        ? prev.filter((item) => item.key !== key)
        : prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      addItem,
      removeItem,
      setQuantity,
      clear,
    }),
    [items, addItem, removeItem, setQuantity, clear]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <Snackbar
        open={!!toast}
        autoHideDuration={3500}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{ bottom: { xs: 84, md: 24 } }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setToast(null)}
          action={
            <Button component={Link} href={paths.cart} color="inherit" size="small" onClick={() => setToast(null)}>
              مشاهده سبد
            </Button>
          }
          sx={{ borderRadius: 2, alignItems: 'center' }}
        >
          {toast}
        </Alert>
      </Snackbar>
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
