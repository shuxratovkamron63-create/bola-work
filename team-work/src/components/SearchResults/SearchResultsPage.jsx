import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, LayoutGrid, Grid3X3, List, X, Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext.jsx';
import { ProductCard } from '../ProductCard/ProductCard.jsx';
import { CatalogFilters } from '../Catalog/CatalogFilters.jsx';
import { filterAndSortProducts, getPriceBounds } from '../../utils/filterProducts.jsx';

const SEARCH_RESULTS_CSS = `
.lala-search-page {
  width: 100%;
}
.lala-search-page__head {
  margin-bottom: 18px;
}
.lala-search-page__title-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.lala-search-page__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #222533;
}
.lala-search-page__count {
  font-size: 13px;
  font-weight: 600;
  color: #8c92a2;
}
.lala-search-page__query-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
  font-size: 13.5px;
  color: #5b6070;
}
.lala-search-page__clear-q {
  border: none;
  background: #f2f4f8;
  color: #2c3040;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
}
.lala-search-page__clear-q:hover {
  background: #e5e8f0;
}
.lala-search-page__empty {
  background: #f8f9fb;
  border: 1px dashed #dce0ea;
  border-radius: 12px;
  padding: 48px 20px;
  text-align: center;
  color: #5b6070;
}
.lala-search-page__empty-icon {
  color: #b4bac8;
  margin-bottom: 10px;
}
.lala-search-page__empty h3 {
  margin: 0 0 6px;
  font-size: 17px;
  color: #222533;
}
.lala-search-page__empty p {
  margin: 0 0 16px;
  font-size: 13.5px;
}
.lala-search-page__empty-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}
.lala-search-page__catalog-btn {
  margin-top: 10px;
  border: 1.5px solid #ffd24d;
  border-radius: 999px;
  background: #ffffff;
  color: #222533;
  font-size: 13px;
  font-weight: 700;
  padding: 9px 22px;
  cursor: pointer;
}
@media (max-width: 640px) {
  .lala-search-page__title {
    font-size: 20px;
  }
}
`;

const CATALOG_SHARED_FALLBACK_CSS = `
.lala-catalog__layout{display:grid;grid-template-columns:240px 1fr;gap:24px;align-items:start}
.lala-catalog__sidebar{position:sticky;top:16px}
.lala-catalog__toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #eef0f4}
.lala-catalog__mob-filter-btn{display:none;align-items:center;gap:7px;border:none;background:transparent;color:#222533;font-size:13.5px;font-weight:700;padding:6px 4px;cursor:pointer}
.lala-catalog__filter-badge{background:#ffd24d;color:#222533;font-size:11px;font-weight:800;min-width:18px;height:18px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;padding:0 5px}
.lala-catalog__sort-select{border:1px solid #e1e4ec;border-radius:6px;padding:7px 12px;font-size:13px;color:#2c3040;background:#fff;outline:none;cursor:pointer}
.lala-catalog__views{display:flex;align-items:center;gap:6px}
.lala-catalog__views-label{font-size:12.5px;color:#8c92a2;margin-right:4px}
.lala-view-btn{width:30px;height:30px;border-radius:6px;border:1px solid transparent;background:transparent;color:#9ba0ae;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.lala-view-btn.is-active{color:#222533;background:#fff4cc;border-color:#ffd24d}
.lala-products-grid{display:grid;gap:14px}
.lala-products-grid--grid-5{grid-template-columns:repeat(5,minmax(0,1fr))}
.lala-products-grid--grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.lala-products-grid--list{grid-template-columns:1fr}
.lala-catalog__empty-btn{margin-top:10px;border:none;border-radius:999px;background:#ffd24d;color:#222533;font-size:13px;font-weight:700;padding:10px 22px;cursor:pointer}
.lala-mob-filters{position:fixed;inset:0;z-index:130;background:#fff;display:flex;flex-direction:column}
.lala-mob-filters__header{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #eceef3}
.lala-mob-filters__close{border:none;background:transparent;color:#222533;padding:6px;cursor:pointer;display:inline-flex}
.lala-mob-filters__title{margin:0;font-size:16px;font-weight:700;color:#222533}
.lala-mob-filters__body{flex:1;overflow-y:auto;padding:8px 16px 20px}
.lala-mob-filters__footer{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px 16px;border-top:1px solid #eceef3;background:#fff}
.lala-mob-filters__reset{border:1.5px solid #ffd24d;border-radius:999px;background:#fff;color:#222533;font-size:12.5px;font-weight:700;padding:11px 14px;cursor:pointer}
.lala-mob-filters__apply{border:none;border-radius:999px;background:#ffd24d;color:#222533;font-size:12.5px;font-weight:700;padding:11px 14px;cursor:pointer}
@media(max-width:1200px){.lala-products-grid--grid-5{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:960px){.lala-catalog__layout{grid-template-columns:1fr}.lala-catalog__sidebar{display:none}.lala-catalog__mob-filter-btn{display:inline-flex}.lala-products-grid--grid-5,.lala-products-grid--grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:640px){.lala-catalog__toolbar{flex-wrap:wrap;gap:10px}.lala-catalog__sort{order:3;width:100%}.lala-catalog__sort-select{width:100%}.lala-catalog__views-label{display:none}.lala-products-grid--grid-5,.lala-products-grid--grid-3{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}
`;

if (typeof document !== 'undefined') {
  if (!document.getElementById('lala-catalog-shared-style')) {
    const shared = document.createElement('style');
    shared.id = 'lala-catalog-shared-style';
    shared.textContent = CATALOG_SHARED_FALLBACK_CSS;
    document.head.appendChild(shared);
  }
  if (!document.getElementById('lala-search-results-style')) {
    const style = document.createElement('style');
    style.id = 'lala-search-results-style';
    style.textContent = SEARCH_RESULTS_CSS;
    document.head.appendChild(style);
  }
}

export function SearchResultsPage({
  searchQuery = '',
  onClearSearch,
  onGoToCatalog,
}) {
  const { categories, products } = useStore();
  const priceBounds = useMemo(() => getPriceBounds(products), [products]);

  const [filters, setFilters] = useState({
    categoryId: null,
    subcategoryId: null,
    minPrice: priceBounds.min,
    maxPrice: priceBounds.max,
    colors: [],
    sizes: [],
  });

  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid-5');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const handleResetFilters = () => {
    setFilters({
      categoryId: null,
      subcategoryId: null,
      minPrice: priceBounds.min,
      maxPrice: priceBounds.max,
      colors: [],
      sizes: [],
    });
    setSortBy('default');
  };

  const results = useMemo(
    () =>
      filterAndSortProducts({
        products,
        categories,
        filters,
        searchQuery,
        sortBy,
      }),
    [products, categories, filters, searchQuery, sortBy]
  );

  const activeFilterCount =
    (filters.categoryId || filters.subcategoryId ? 1 : 0) +
    filters.colors.length +
    filters.sizes.length +
    (filters.minPrice > priceBounds.min || filters.maxPrice < priceBounds.max
      ? 1
      : 0);

  return (
    <section className="lala-search-page">
      <div className="lala-search-page__head">
        <div className="lala-search-page__title-row">
          <h1 className="lala-search-page__title">Результаты поиска</h1>
          <span className="lala-search-page__count">{results.length}</span>
        </div>

        {searchQuery.trim() && (
          <div className="lala-search-page__query-bar">
            <span>
              По запросу: <strong>«{searchQuery.trim()}»</strong>
            </span>
            {onClearSearch && (
              <button
                type="button"
                className="lala-search-page__clear-q"
                onClick={onClearSearch}
              >
                Сбросить запрос
              </button>
            )}
          </div>
        )}
      </div>

      <div className="lala-catalog__layout">
        <div className="lala-catalog__sidebar">
          <CatalogFilters
            categories={categories}
            filters={filters}
            priceBounds={priceBounds}
            onChange={setFilters}
            onReset={handleResetFilters}
          />
        </div>

        <div className="lala-catalog__main">
          <div className="lala-catalog__toolbar">
            <button
              type="button"
              className="lala-catalog__mob-filter-btn"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal size={16} />
              <span>Фильтры</span>
              {activeFilterCount > 0 && (
                <span className="lala-catalog__filter-badge">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="lala-catalog__sort">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="lala-catalog__sort-select"
                aria-label="Сортировка результатов"
              >
                <option value="default">По умолчанию (определение)</option>
                <option value="price_asc">Сначала дешевле</option>
                <option value="price_desc">Сначала дороже</option>
                <option value="name_asc">По названию (А-Я)</option>
                <option value="availability">По наличию</option>
              </select>
            </div>

            <div className="lala-catalog__views">
              <span className="lala-catalog__views-label">Вид:</span>
              <button
                type="button"
                className={`lala-view-btn ${viewMode === 'grid-5' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid-5')}
                aria-label="Компактная сетка"
              >
                <Grid3X3 size={17} />
              </button>
              <button
                type="button"
                className={`lala-view-btn ${viewMode === 'grid-3' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid-3')}
                aria-label="Крупная сетка"
              >
                <LayoutGrid size={17} />
              </button>
              <button
                type="button"
                className={`lala-view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="Список"
              >
                <List size={18} />
              </button>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="lala-search-page__empty">
              <Search size={36} className="lala-search-page__empty-icon" />
              <h3>По вашему запросу ничего не найдено</h3>
              <p>
                Попробуйте изменить запрос (например, «боди» или «пеленка») или
                сбросить фильтры.
              </p>
              <div className="lala-search-page__empty-actions">
                <button
                  type="button"
                  className="lala-catalog__empty-btn"
                  onClick={handleResetFilters}
                >
                  Сбросить фильтры
                </button>
                {onGoToCatalog && (
                  <button
                    type="button"
                    className="lala-search-page__catalog-btn"
                    onClick={onGoToCatalog}
                  >
                    Перейти в каталог
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className={`lala-products-grid lala-products-grid--${viewMode}`}>
              {results.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  viewMode={viewMode === 'list' ? 'list' : 'grid'}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div
          className="lala-mob-filters"
          role="dialog"
          aria-modal="true"
          aria-label="Фильтры"
        >
          <div className="lala-mob-filters__header">
            <button
              type="button"
              className="lala-mob-filters__close"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Закрыть фильтры"
            >
              <X size={20} />
            </button>
            <h2 className="lala-mob-filters__title">Фильтры</h2>
            <span style={{ width: 32 }} />
          </div>

          <div className="lala-mob-filters__body">
            <CatalogFilters
              categories={categories}
              filters={filters}
              priceBounds={priceBounds}
              onChange={setFilters}
              onReset={handleResetFilters}
              isMobileModal={true}
            />
          </div>

          <div className="lala-mob-filters__footer">
            <button
              type="button"
              className="lala-mob-filters__reset"
              onClick={handleResetFilters}
            >
              СБРОСИТЬ
            </button>
            <button
              type="button"
              className="lala-mob-filters__apply"
              onClick={() => setMobileFiltersOpen(false)}
            >
              Показать ({results.length})
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default SearchResultsPage;
