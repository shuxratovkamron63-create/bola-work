import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../data/mockData.jsx';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CATEGORIES: 'lala_store_categories_v1',
  FAVORITES: 'lala_store_favorites_v1',
  CART: 'lala_store_cart_v1',
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function makeSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-zа-яё0-9-]/gi, '');
}

export function StoreProvider({ children }) {
  const [categories, setCategories] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES)
  );
  const [products] = useState(INITIAL_PRODUCTS);
  const [favorites, setFavorites] = useState(() =>
    loadFromStorage(STORAGE_KEYS.FAVORITES, ['prod-1', 'prod-5'])
  );
  const [cart, setCart] = useState(() => loadFromStorage(STORAGE_KEYS.CART, []));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    } catch {
      // ignore storage quota errors
    }
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch {
      // ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  // Favorites actions
  const toggleFavorite = useCallback((productId) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const isFavorite = useCallback(
    (productId) => favorites.includes(productId),
    [favorites]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  // Cart actions
  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId: product.id, quantity: 1 }];
    });
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  // Admin Categories CRUD
  const addCategory = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const newCat = {
      id: `cat-${Date.now()}`,
      name: trimmed,
      slug: makeSlug(trimmed) || `cat-${Date.now()}`,
      subcategories: [],
    };
    setCategories((prev) => [...prev, newCat]);
    return newCat;
  }, []);

  const updateCategory = useCallback((categoryId, name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? { ...cat, name: trimmed, slug: makeSlug(trimmed) || cat.slug }
          : cat
      )
    );
  }, []);

  const deleteCategory = useCallback((categoryId) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== categoryId));
  }, []);

  const addSubcategory = useCallback((parentId, name) => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const newSub = {
      id: `sub-${Date.now()}`,
      name: trimmed,
      slug: makeSlug(trimmed) || `sub-${Date.now()}`,
    };
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === parentId
          ? { ...cat, subcategories: [...cat.subcategories, newSub] }
          : cat
      )
    );
    return newSub;
  }, []);

  const updateSubcategory = useCallback((parentId, subId, name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === parentId
          ? {
              ...cat,
              subcategories: cat.subcategories.map((sub) =>
                sub.id === subId
                  ? { ...sub, name: trimmed, slug: makeSlug(trimmed) || sub.slug }
                  : sub
              ),
            }
          : cat
      )
    );
  }, []);

  const deleteSubcategory = useCallback((parentId, subId) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === parentId
          ? {
              ...cat,
              subcategories: cat.subcategories.filter((sub) => sub.id !== subId),
            }
          : cat
      )
    );
  }, []);

  const value = useMemo(
    () => ({
      categories,
      products,
      favorites,
      cart,
      cartCount,
      toggleFavorite,
      isFavorite,
      clearFavorites,
      addToCart,
      addCategory,
      updateCategory,
      deleteCategory,
      addSubcategory,
      updateSubcategory,
      deleteSubcategory,
    }),
    [
      categories,
      products,
      favorites,
      cart,
      cartCount,
      toggleFavorite,
      isFavorite,
      clearFavorites,
      addToCart,
      addCategory,
      updateCategory,
      deleteCategory,
      addSubcategory,
      updateSubcategory,
      deleteSubcategory,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}

export function useOptionalStore() {
  return useContext(StoreContext);
}
