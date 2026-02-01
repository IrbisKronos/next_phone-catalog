'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '@/types/Product';

type FavoritesContextType = {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (itemId: string) => void;
  toggleItem: (product: Product) => void;
  isInFavorites: (itemId: string) => boolean;
  totalItems: number;
  isHydrated: boolean;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydration fix - read localStorage only on client
  useEffect(() => {
    const saved = localStorage.getItem('favoriteProducts');
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- Required for SSR hydration: localStorage is unavailable on server
        setItems(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to parse favorites from localStorage:', error);
        localStorage.removeItem('favoriteProducts');
      }
    }
    setIsHydrated(true);
  }, []);

  // Sync with localStorage and cookies
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('favoriteProducts', JSON.stringify(items));

      // Set cookie for SSR Header badge (optional)
      document.cookie = `favoritesCount=${items.length}; path=/; max-age=2592000`; // 30 days
    }
  }, [items, isHydrated]);

  const addItem = (product: Product) => {
    setItems(prev => {
      // Prevent duplicates
      if (prev.some(item => item.itemId === product.itemId)) {
        return prev;
      }
      return [...prev, product];
    });
  };

  const removeItem = (itemId: string) => {
    setItems(prev => prev.filter(item => item.itemId !== itemId));
  };

  const toggleItem = (product: Product) => {
    setItems(prev => {
      const exists = prev.some(item => item.itemId === product.itemId);

      if (exists) {
        return prev.filter(item => item.itemId !== product.itemId);
      }

      return [...prev, product];
    });
  };

  const isInFavorites = (itemId: string) => {
    return items.some(item => item.itemId === itemId);
  };

  const totalItems = items.length;

  return (
    <FavoritesContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        toggleItem,
        isInFavorites,
        totalItems,
        isHydrated,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}
