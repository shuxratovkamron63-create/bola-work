import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../data/mockData.jsx';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CATEGORIES: 'lala_store_categories_v1',
  FAVORITES: 'lala_store_favorites_v1',
  CART: 'lala_store_cart_v1',
  RECENT: 'lala_store_recent_v1',
  // Muzaffar (savat va buyurtma): buyurtmalar shu kalitda saqlanadi.
  // Kabinet (Mubina) faqat o'qiydi — kelishilgan tuzilma:
  // { id, userId, status, createdAt, total, itemsCount, items: [{ productId, name, price, quantity, size?, image? }] }
  ORDERS: 'lala_store_orders_v1',
};

export const ORDER_STATUS_LABELS = {
  paid: 'Оплачен',
  shipped: 'Отправлен',
  delivered: 'Доставлен',
  cancelled: 'Отменён',
};

export const ORDER_STATUS_FLOW = ['paid', 'shipped', 'delivered', 'cancelled'];

export function readCurrentUserId() {
  try {
    return (
      localStorage.getItem('lala_user_id') ?? sessionStorage.getItem('lala_user_id') ?? 'guest'
    );
  } catch {
    return 'guest';
  }
}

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
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    loadFromStorage(STORAGE_KEYS.RECENT, [])
  );
  const [orders, setOrders] = useState(() => loadFromStorage(STORAGE_KEYS.ORDERS, []));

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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentlyViewed));
    } catch {
      // ignore storage quota errors
    }
  }, [recentlyViewed]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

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

  // Recently viewed (for «Ранее вы смотрели»)
  const recordView = useCallback((productId) => {
    if (!productId) return;
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 12));
  }, []);

  // Cart actions
  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: Math.min(99, item.quantity + 1),
                selected: item.selected !== false,
              }
            : item
        );
      }
      return [...prev, { productId: product.id, quantity: 1, selected: true }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const removeManyFromCart = useCallback((productIds) => {
    const ids = new Set(productIds);
    setCart((prev) => prev.filter((item) => !ids.has(item.productId)));
  }, []);

  const changeCartQuantity = useCallback((productId, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(99, Math.max(1, item.quantity + delta)) }
          : item
      )
    );
  }, []);

  const toggleCartSelected = useCallback((productId) => {
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? { ...item, selected: !(item.selected !== false) }
          : item
      )
    );
  }, []);

  const setAllCartSelected = useCallback((selected) => {
    setCart((prev) => prev.map((item) => ({ ...item, selected })));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => {
          const product = products.find((p) => p.id === item.productId);
          if (!product) return null;
          return {
            ...product,
            quantity: item.quantity,
            selected: item.selected !== false,
          };
        })
        .filter(Boolean),
    [cart, products]
  );

  const selectedCartItems = useMemo(
    () => cartItems.filter((item) => item.selected),
    [cartItems]
  );

  const selectedCartCount = useMemo(
    () => selectedCartItems.reduce((sum, item) => sum + item.quantity, 0),
    [selectedCartItems]
  );

  const cartTotal = useMemo(
    () => selectedCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [selectedCartItems]
  );

  const allCartSelected = useMemo(
    () => cartItems.length > 0 && cartItems.every((item) => item.selected),
    [cartItems]
  );

  const recentlyViewedProducts = useMemo(
    () =>
      recentlyViewed
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean)
        .slice(0, 8),
    [recentlyViewed, products]
  );

  // Orders (Muzaffar): yozadi savat/oformlenie, o'qiydi admin va kabinet.
  const createOrder = useCallback((payload = {}) => {
    const items = Array.isArray(payload.items) ? payload.items : [];
    const itemsCount = items.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
    const total =
      payload.total ??
      items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);
    const order = {
      id: `ord-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: readCurrentUserId(),
      status: 'paid',
      createdAt: new Date().toISOString(),
      total,
      itemsCount,
      items,
      region: payload.region ?? null,
      payment: payload.payment ?? null,
      delivery: payload.delivery ?? null,
      customer: payload.customer ?? null,
      comment: payload.comment ?? '',
      source: payload.source ?? 'cart',
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  }, []);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status,
              ...(status === 'delivered' && !order.deliveredAt
                ? { deliveredAt: new Date().toISOString() }
                : {}),
            }
          : order
      )
    );
  }, []);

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
      cartItems,
      selectedCartItems,
      selectedCartCount,
      cartTotal,
      allCartSelected,
      recentlyViewed,
      recentlyViewedProducts,
      orders,
      toggleFavorite,
      isFavorite,
      clearFavorites,
      addToCart,
      removeFromCart,
      removeManyFromCart,
      changeCartQuantity,
      toggleCartSelected,
      setAllCartSelected,
      clearCart,
      recordView,
      createOrder,
      updateOrderStatus,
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
      cartItems,
      selectedCartItems,
      selectedCartCount,
      cartTotal,
      allCartSelected,
      recentlyViewed,
      recentlyViewedProducts,
      orders,
      toggleFavorite,
      isFavorite,
      clearFavorites,
      addToCart,
      removeFromCart,
      removeManyFromCart,
      changeCartQuantity,
      toggleCartSelected,
      setAllCartSelected,
      clearCart,
      recordView,
      createOrder,
      updateOrderStatus,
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
