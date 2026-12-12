import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, LayoutGrid, Grid3X3, List, X, ChevronRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext.jsx';
import { ProductCard } from '../ProductCard/ProductCard.jsx';
import { CatalogFilters } from './CatalogFilters.jsx';
import { filterAndSortProducts, getPriceBounds } from '../../utils/filterProducts.jsx';

const CATALOG_PAGE_CSS = `
.lala-catalog {
  width: 100%;
}
.lala-catalog__head {
  margin-bottom: 18px;
}
.lala-catalog__title-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.lala-catalog__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #222533;
}
.lala-catalog__count {
  font-size: 13px;
  font-weight: 600;
  color: #8c92a2;
}
.lala-breadcrumbs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
  font-size: 12px;
  color: #8c92a2;
}
.lala-breadcrumbs__link {
  border: none;
  background: transparent;
  padding: 0;
  color: #6b7182;
  font-size: 12px;
  cursor: pointer;
}
.lala-breadcrumbs__link:hover {
  color: #222533;
  text-decoration: underline;
}
.lala-breadcrumbs__current {
  color: #222533;
  font-weight: 600;
}
.lala-catalog__layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 24px;
  align-items: start;
}
.lala-catalog__sidebar {
  position: sticky;
  top: 16px;
}
.lala-catalog__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eef0f4;
}
.lala-catalog__mob-filter-btn {
  display: none;
  align-items: center;
  gap: 7px;
  border: none;
  background: transparent;
  color: #222533;
  font-size: 13.5px;
  font-weight: 700;
  padding: 6px 4px;
  cursor: pointer;
}
.lala-catalog__filter-badge {
  background: #ffd24d;
  color: #222533;
  font-size: 11px;
  font-weight: 800;
  min-width: 18px;
  height: 18px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 5px;
}
.lala-catalog__sort-select {
  border: 1px solid #e1e4ec;
  border-radius: 6px;
  padding: 7px 12px;
  font-size: 13px;
  color: #2c3040;
  background: #ffffff;
  outline: none;
  cursor: pointer;
}
.lala-catalog__sort-select:focus {
  border-color: #ffd24d;
}
.lala-catalog__views {
  display: flex;
  align-items: center;
  gap: 6px;
}
.lala-catalog__views-label {
  font-size: 12.5px;
  color: #8c92a2;
  margin-right: 4px;
}
.lala-view-btn {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: #9ba0ae;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.lala-view-btn:hover {
  color: #222533;
  background: #f5f6f9;
}
.lala-view-btn.is-active {
  color: #222533;
  background: #fff4cc;
  border-color: #ffd24d;
}
.lala-products-grid {
  display: grid;
  gap: 14px;
}
.lala-products-grid--grid-5 {
  grid-template-columns: repeat(5, minmax(0, 1fr));
}
.lala-products-grid--grid-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.lala-products-grid--list {
  grid-template-columns: 1fr;
}
.lala-catalog__empty {
  background: #f8f9fb;
  border: 1px dashed #dce0ea;
  border-radius: 12px;
  padding: 40px 20px;
  text-align: center;
  color: #5b6070;
}
.lala-catalog__empty-btn {
  margin-top: 10px;
  border: none;
  border-radius: 999px;
  background: #ffd24d;
  color: #222533;
  font-size: 13px;
  font-weight: 700;
  padding: 10px 22px;
  cursor: pointer;
}
.lala-mob-filters {
  position: fixed;
  inset: 0;
  z-index: 130;
  background: #ffffff;
  display: flex;
  flex-direction: column;
}
.lala-mob-filters__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #eceef3;
}
.lala-mob-filters__close {
  border: none;
  background: transparent;
  color: #222533;
  padding: 6px;
  cursor: pointer;
  display: inline-flex;
}
.lala-mob-filters__title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #222533;
}
.lala-mob-filters__body {
  flex: 1;
  overflow-y: auto;
  padding: 8px 16px 20px;
}
.lala-mob-filters__footer {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 12px 16px;
  border-top: 1px solid #eceef3;
  background: #ffffff;
}
.lala-mob-filters__reset {
  border: 1.5px solid #ffd24d;
  border-radius: 999px;
  background: #ffffff;
  color: #222533;
  font-size: 12.5px;
  font-weight: 700;
  padding: 11px 14px;
  cursor: pointer;
}
.lala-mob-filters__apply {
  border: none;
  border-radius: 999px;
  background: #ffd24d;
  color: #222533;
  font-size: 12.5px;
  font-weight: 700;
  padding: 11px 14px;
  cursor: pointer;
}
@media (max-width: 1200px) {
  .lala-products-grid--grid-5 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@media (max-width: 960px) {
  .lala-catalog__layout {
    grid-template-columns: 1fr;
  }
  .lala-catalog__sidebar {
    display: none;
  }
  .lala-catalog__mob-filter-btn {
    display: inline-flex;
  }
  .lala-products-grid--grid-5,
  .lala-products-grid--grid-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 640px) {
  .lala-catalog__title {
    font-size: 20px;
  }
  .lala-catalog__toolbar {
    flex-wrap: wrap;
    gap: 10px;
  }
  .lala-catalog__sort {
    order: 3;
    width: 100%;
  }
  .lala-catalog__sort-select {
    width: 100%;
  }
  .lala-catalog__views-label {
    display: none;
  }
  .lala-products-grid--grid-5,
  .lala-products-grid--grid-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-catalog-shared-style')) {
  const style = document.createElement('style');
  style.id = 'lala-catalog-shared-style';
  style.textContent = CATALOG_PAGE_CSS;
  document.head.appendChild(style);
}

export function CatalogPage({
  selectedCategoryId = null,
  selectedSubcategoryId = null,
  onCategoryChange,
}) {
  const { categories, products } = useStore();
  const priceBounds = useMemo(() => getPriceBounds(products), [products]);

  const [localCategory, setLocalCategory] = useState({
    categoryId: selectedCategoryId,
    subcategoryId: selectedSubcategoryId,
  });

  // Sync controlled category props if provided by parent App
  const activeCategoryId = onCategoryChange
    ? selectedCategoryId
    : localCategory.categoryId;
  const activeSubcategoryId = onCategoryChange
    ? selectedSubcategoryId
    : localCategory.subcategoryId;

  const [filters, setFilters] = useState({
    minPrice: priceBounds.min,
    maxPrice: priceBounds.max,
    colors: [],
    sizes: [],
  });

  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid-5'); // 'grid-5' | 'grid-3' | 'list'
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const mergedFilters = useMemo(
    () => ({
      ...filters,
      categoryId: activeCategoryId,
      subcategoryId: activeSubcategoryId,
    }),
    [filters, activeCategoryId, activeSubcategoryId]
  );

  const handleFiltersChange = (next) => {
    const { categoryId, subcategoryId, ...rest } = next;
    setFilters(rest);

    if (onCategoryChange) {
      onCategoryChange(categoryId ?? null, subcategoryId ?? null);
    } else {
      setLocalCategory({
        categoryId: categoryId ?? null,
        subcategoryId: subcategoryId ?? null,
      });
    }
  };

  const handleResetFilters = () => {
    setFilters({
      minPrice: priceBounds.min,
      maxPrice: priceBounds.max,
      colors: [],
      sizes: [],
    });
    setSortBy('default');

    if (onCategoryChange) {
      onCategoryChange(null, null);
    } else {
      setLocalCategory({ categoryId: null, subcategoryId: null });
    }
  };

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts({
        products,
        categories,
        filters: mergedFilters,
        sortBy,
      }),
    [products, categories, mergedFilters, sortBy]
  );

  const activeCategoryObj = categories.find((c) => c.id === activeCategoryId);
  const activeSubcategoryObj = activeCategoryObj?.subcategories?.find(
    (s) => s.id === activeSubcategoryId
  );

  const pageTitle =
    activeSubcategoryObj?.name || activeCategoryObj?.name || 'Каталог';

  const activeFilterCount =
    (activeCategoryId || activeSubcategoryId ? 1 : 0) +
    filters.colors.length +
    filters.sizes.length +
    (filters.minPrice > priceBounds.min || filters.maxPrice < priceBounds.max
      ? 1
      : 0);

  return (
    <section className="lala-catalog">
      <div className="lala-catalog__head">
        <div className="lala-catalog__title-row">
          <h1 className="lala-catalog__title">{pageTitle}</h1>
          <span className="lala-catalog__count">{filteredProducts.length}</span>
        </div>

        <nav className="lala-breadcrumbs" aria-label="Хлебные крошки">
          <button
            type="button"
            className="lala-breadcrumbs__link"
            onClick={() => handleFiltersChange({ ...mergedFilters, categoryId: null, subcategoryId: null })}
          >
            Каталог
          </button>
          {activeCategoryObj && (
            <>
              <ChevronRight size={13} />
              <button
                type="button"
                className="lala-breadcrumbs__link"
                onClick={() =>
                  handleFiltersChange({
                    ...mergedFilters,
                    categoryId: activeCategoryObj.id,
                    subcategoryId: null,
                  })
                }
              >
                {activeCategoryObj.name}
              </button>
            </>
          )}
          {activeSubcategoryObj && (
            <>
              <ChevronRight size={13} />
              <span className="lala-breadcrumbs__current">
                {activeSubcategoryObj.name}
              </span>
            </>
          )}
        </nav>
      </div>

      <div className="lala-catalog__layout">
        {/* Desktop Left Filters */}
        <div className="lala-catalog__sidebar">
          <CatalogFilters
            categories={categories}
            filters={mergedFilters}
            priceBounds={priceBounds}
            onChange={handleFiltersChange}
            onReset={handleResetFilters}
          />
        </div>

        {/* Main Content */}
        <div className="lala-catalog__main">
          <div className="lala-catalog__toolbar">
            {/* Mobile Filters Button */}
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

            {/* Sort Select */}
            <div className="lala-catalog__sort">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="lala-catalog__sort-select"
                aria-label="Сортировка"
              >
                <option value="default">По умолчанию (определение)</option>
                <option value="price_asc">Сначала дешевле</option>
                <option value="price_desc">Сначала дороже</option>
                <option value="name_asc">По названию (А-Я)</option>
                <option value="availability">По наличию</option>
              </select>
            </div>

            {/* View Switcher */}
            <div className="lala-catalog__views">
              <span className="lala-catalog__views-label">Вид:</span>
              <button
                type="button"
                className={`lala-view-btn ${viewMode === 'grid-5' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid-5')}
                title="Сетка 5 в ряд"
                aria-label="Компактная сетка"
              >
                <Grid3X3 size={17} />
              </button>
              <button
                type="button"
                className={`lala-view-btn ${viewMode === 'grid-3' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid-3')}
                title="Крупная сетка"
                aria-label="Крупная сетка"
              >
                <LayoutGrid size={17} />
              </button>
              <button
                type="button"
                className={`lala-view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => setViewMode('list')}
                title="Список"
                aria-label="Список"
              >
                <List size={18} />
              </button>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="lala-catalog__empty">
              <p>По выбранным фильтрам товары не найдены.</p>
              <button
                type="button"
                className="lala-catalog__empty-btn"
                onClick={handleResetFilters}
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className={`lala-products-grid lala-products-grid--${viewMode}`}>
              {filteredProducts.map((product) => (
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

      {/* Mobile Full-screen Filters Modal */}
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
              filters={mergedFilters}
              priceBounds={priceBounds}
              onChange={handleFiltersChange}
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
              Показать ({filteredProducts.length})
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default CatalogPage;
