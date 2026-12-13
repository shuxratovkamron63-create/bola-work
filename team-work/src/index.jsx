// Public JSX module exports for easy integration into the shared project
export { StoreProvider, useStore, useOptionalStore } from './context/StoreContext.jsx';
export { ProductCard } from './components/ProductCard/ProductCard.jsx';
export { SearchBar } from './components/SearchBar/SearchBar.jsx';
export { CatalogPage } from './components/Catalog/CatalogPage.jsx';
export { CatalogFilters } from './components/Catalog/CatalogFilters.jsx';
export { MobileCatalogMenu } from './components/Catalog/MobileCatalogMenu.jsx';
export { SearchResultsPage } from './components/SearchResults/SearchResultsPage.jsx';
export { FavoritesPage } from './components/Favorites/FavoritesPage.jsx';
export { CartPage } from './components/Cart/CartPage.jsx';
export { CheckoutModal } from './components/Cart/CheckoutModal.jsx';
export { QuickOrderModal } from './components/Cart/QuickOrderModal.jsx';
export { AdminCategoriesPage } from './components/Admin/AdminCategoriesPage.jsx';
export { AdminOrdersPage } from './components/Admin/AdminOrdersPage.jsx';
export {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_FLOW,
  readCurrentUserId,
} from './context/StoreContext.jsx';
