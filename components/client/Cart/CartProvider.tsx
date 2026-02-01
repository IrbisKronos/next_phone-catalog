'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '@/types/Product';

export interface CartProduct extends Product {
  quantity: number;
}

type CartContextType = {
  items: CartProduct[];
  addItem: (product: Product) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (itemId: string) => boolean;
  totalPrice: number;
  totalItems: number;
  isHydrated: boolean;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartProduct[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydration fix - read localStorage only on client
  useEffect(() => {
    const saved = localStorage.getItem('cartProducts');
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- Required for SSR hydration: localStorage is unavailable on server
        setItems(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to parse cart from localStorage:', error);
        localStorage.removeItem('cartProducts');
      }
    }
    setIsHydrated(true);
  }, []);

  // Sync with localStorage and cookies
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('cartProducts', JSON.stringify(items));

      // Set cookie for SSR Header badge (optional)
      const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
      document.cookie = `cartCount=${totalQuantity}; path=/; max-age=2592000`; // 30 days
    }
  }, [items, isHydrated]);

  const addItem = (product: Product) => {
    setItems(prev => {
      // Check if product already exists
      const existingIndex = prev.findIndex(item => item.itemId === product.itemId);

      if (existingIndex >= 0) {
        // Increase quantity if exists
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }

      // Add new product with quantity 1
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeItem = (itemId: string) => {
    setItems(prev => prev.filter(item => item.itemId !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) return;

    setItems(prev =>
      prev.map(item =>
        item.itemId === itemId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const isInCart = (itemId: string) => {
    return items.some(item => item.itemId === itemId);
  };

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isInCart,
        totalPrice,
        totalItems,
        isHydrated,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
