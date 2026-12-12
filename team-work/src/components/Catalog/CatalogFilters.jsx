import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AVAILABLE_COLORS, AVAILABLE_SIZES } from '../../data/mockData.jsx';

const CATALOG_FILTERS_CSS = `
.lala-filters {
  width: 100%;
  background: #ffffff;
}
.lala-filters__badge-header {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 10px 16px;
  border-radius: 6px;
  background: #ffd24d;
  color: #222533;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 14px;
}
.lala-filter-section {
  border-bottom: 1px solid #eef0f4;
  padding: 12px 0;
}
.lala-filter-section__header {
  width: 100%;
  border: none;
  background: transparent;
  padding: 4px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 700;
  color: #222533;
  cursor: pointer;
}
.lala-filter-section__body {
  padding-top: 10px;
}
.lala-cat-tree,
.lala-cat-tree__subs {
  list-style: none;
  margin: 0;
  padding: 0;
}
.lala-cat-tree__all {
  width: 100%;
  text-align: left;
  border: none;
  background: transparent;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #3a3e50;
  cursor: pointer;
  margin-bottom: 4px;
}
.lala-cat-tree__all.is-active {
  background: #fff4cc;
  color: #1f222e;
}
.lala-cat-tree__item {
  margin-bottom: 2px;
}
.lala-cat-tree__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.lala-cat-tree__parent {
  flex: 1;
  text-align: left;
  border: none;
  background: transparent;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #2c3040;
  cursor: pointer;
}
.lala-cat-tree__parent:hover,
.lala-cat-tree__sub:hover,
.lala-cat-tree__all:hover {
  background: #f6f7fa;
}
.lala-cat-tree__parent.is-active {
  background: #fff4cc;
  color: #1f222e;
}
.lala-cat-tree__toggle {
  border: none;
  background: transparent;
  color: #7c8292;
  cursor: pointer;
  padding: 4px;
  display: inline-flex;
  align-items: center;
}
.lala-cat-tree__subs {
  padding-left: 12px;
  margin-top: 2px;
  border-left: 1px solid #eceef3;
  margin-left: 10px;
}
.lala-cat-tree__sub {
  width: 100%;
  text-align: left;
  border: none;
  background: transparent;
  padding: 4px 8px;
  border-radius: 5px;
  font-size: 12.5px;
  color: #5b6070;
  cursor: pointer;
}
.lala-cat-tree__sub.is-active {
  background: #fff4cc;
  color: #1f222e;
  font-weight: 600;
}
.lala-price-inputs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 14px;
}
.lala-price-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.lala-price-field__label {
  font-size: 11px;
  color: #8b91a1;
}
.lala-price-field__input {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #dfe2ea;
  border-radius: 6px;
  padding: 7px 10px;
  font-size: 13px;
  font-weight: 600;
  color: #242736;
  background: #f9fafc;
  outline: none;
}
.lala-price-field__input:focus {
  border-color: #ffd24d;
  background: #ffffff;
}
.lala-slider {
  position: relative;
  height: 22px;
  display: flex;
  align-items: center;
  margin: 4px 0;
}
.lala-slider__track {
  position: relative;
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: #e5e7ee;
}
.lala-slider__range {
  position: absolute;
  top: 0;
  bottom: 0;
  background: #ffd24d;
  border-radius: 999px;
}
.lala-slider__input {
  position: absolute;
  left: 0;
  width: 100%;
  height: 22px;
  margin: 0;
  background: none;
  pointer-events: none;
  -webkit-appearance: none;
  appearance: none;
}
.lala-slider__input::-webkit-slider-thumb {
  pointer-events: auto;
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffd24d;
  border: 2.5px solid #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  cursor: pointer;
}
.lala-slider__input::-moz-range-thumb {
  pointer-events: auto;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffd24d;
  border: 2.5px solid #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  cursor: pointer;
}
.lala-price-bounds {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #8b91a1;
  margin-top: 2px;
}
.lala-checkbox-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.lala-checkbox {
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  user-select: none;
  font-size: 12.5px;
  color: #383c4c;
}
.lala-checkbox input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}
.lala-checkbox__box {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1.5px solid #c9cdd8;
  background: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.15s ease;
}
.lala-checkbox input:checked + .lala-checkbox__box {
  background: #282c3e;
  border-color: #282c3e;
}
.lala-checkbox input:checked + .lala-checkbox__box::after {
  content: '';
  width: 4px;
  height: 8px;
  border: solid #ffffff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) translate(-1px, -1px);
}
.lala-filters__reset {
  width: 100%;
  margin-top: 16px;
  border: none;
  border-radius: 999px;
  background: #ffd24d;
  color: #222533;
  font-size: 13px;
  font-weight: 700;
  padding: 10px 16px;
  cursor: pointer;
  transition: background-color 0.18s ease;
}
.lala-filters__reset:hover {
  background: #f5c332;
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-catalog-filters-style')) {
  const style = document.createElement('style');
  style.id = 'lala-catalog-filters-style';
  style.textContent = CATALOG_FILTERS_CSS;
  document.head.appendChild(style);
}

function AccordionSection({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="lala-filter-section">
      <button
        type="button"
        className="lala-filter-section__header"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span>{title}</span>
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && <div className="lala-filter-section__body">{children}</div>}
    </div>
  );
}

/**
 * Reusable CatalogFilters sidebar/panel (Category tree, Dual Price Range Slider, Color, Size, Reset).
 * Used in both Desktop Catalog/Search sidebars and Mobile "Фильтры" modal.
 */
export function CatalogFilters({
  categories = [],
  filters,
  priceBounds = { min: 240, max: 2490 },
  onChange,
  onReset,
  showCategoryFilter = true,
  isMobileModal = false,
}) {
  const [expandedCatIds, setExpandedCatIds] = useState(() =>
    categories.map((c) => c.id)
  );

  const minLimit = priceBounds.min;
  const maxLimit = priceBounds.max;
  const currentMin =
    typeof filters.minPrice === 'number' ? filters.minPrice : minLimit;
  const currentMax =
    typeof filters.maxPrice === 'number' ? filters.maxPrice : maxLimit;

  const span = Math.max(1, maxLimit - minLimit);
  const leftPercent = ((currentMin - minLimit) / span) * 100;
  const rightPercent = 100 - ((currentMax - minLimit) / span) * 100;

  const toggleExpandCategory = (catId) => {
    setExpandedCatIds((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const handleSelectCategory = (categoryId, subcategoryId = null) => {
    onChange({
      ...filters,
      categoryId,
      subcategoryId,
    });
  };

  const handleMinPriceChange = (rawVal) => {
    const num = Number(rawVal);
    if (Number.isNaN(num)) return;
    const clamped = Math.max(minLimit, Math.min(num, currentMax));
    onChange({ ...filters, minPrice: clamped });
  };

  const handleMaxPriceChange = (rawVal) => {
    const num = Number(rawVal);
    if (Number.isNaN(num)) return;
    const clamped = Math.min(maxLimit, Math.max(num, currentMin));
    onChange({ ...filters, maxPrice: clamped });
  };

  const handleToggleColor = (color) => {
    const exists = filters.colors.includes(color);
    const nextColors = exists
      ? filters.colors.filter((c) => c !== color)
      : [...filters.colors, color];
    onChange({ ...filters, colors: nextColors });
  };

  const handleToggleSize = (size) => {
    const exists = filters.sizes.includes(size);
    const nextSizes = exists
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size];
    onChange({ ...filters, sizes: nextSizes });
  };

  return (
    <aside className={`lala-filters ${isMobileModal ? 'lala-filters--modal' : ''}`}>
      {!isMobileModal && (
        <div className="lala-filters__badge-header">Фильтры</div>
      )}

      {showCategoryFilter && (
        <AccordionSection title="Раздел" defaultOpen={true}>
          <ul className="lala-cat-tree">
            <li>
              <button
                type="button"
                className={`lala-cat-tree__all ${
                  !filters.categoryId && !filters.subcategoryId ? 'is-active' : ''
                }`}
                onClick={() => handleSelectCategory(null, null)}
              >
                Все товары
              </button>
            </li>
            {categories.map((cat) => {
              const isExpanded = expandedCatIds.includes(cat.id);
              const isCatActive =
                filters.categoryId === cat.id && !filters.subcategoryId;
              const hasSubs = cat.subcategories && cat.subcategories.length > 0;

              return (
                <li key={cat.id} className="lala-cat-tree__item">
                  <div className="lala-cat-tree__row">
                    <button
                      type="button"
                      className={`lala-cat-tree__parent ${
                        isCatActive ? 'is-active' : ''
                      }`}
                      onClick={() => handleSelectCategory(cat.id, null)}
                    >
                      {cat.name}
                    </button>
                    {hasSubs && (
                      <button
                        type="button"
                        className="lala-cat-tree__toggle"
                        onClick={() => toggleExpandCategory(cat.id)}
                        aria-label={`Раскрыть ${cat.name}`}
                      >
                        {isExpanded ? (
                          <ChevronUp size={14} />
                        ) : (
                          <ChevronDown size={14} />
                        )}
                      </button>
                    )}
                  </div>

                  {hasSubs && isExpanded && (
                    <ul className="lala-cat-tree__subs">
                      {cat.subcategories.map((sub) => {
                        const isSubActive = filters.subcategoryId === sub.id;
                        return (
                          <li key={sub.id}>
                            <button
                              type="button"
                              className={`lala-cat-tree__sub ${
                                isSubActive ? 'is-active' : ''
                              }`}
                              onClick={() => handleSelectCategory(cat.id, sub.id)}
                            >
                              {sub.name}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </AccordionSection>
      )}

      <AccordionSection title="Цена" defaultOpen={true}>
        <div className="lala-price-inputs">
          <div className="lala-price-field">
            <label className="lala-price-field__label" htmlFor="lala-price-min">
              От
            </label>
            <input
              id="lala-price-min"
              type="number"
              min={minLimit}
              max={currentMax}
              value={currentMin}
              onChange={(e) => handleMinPriceChange(e.target.value)}
              className="lala-price-field__input"
            />
          </div>
          <div className="lala-price-field">
            <label className="lala-price-field__label" htmlFor="lala-price-max">
              До
            </label>
            <input
              id="lala-price-max"
              type="number"
              min={currentMin}
              max={maxLimit}
              value={currentMax}
              onChange={(e) => handleMaxPriceChange(e.target.value)}
              className="lala-price-field__input"
            />
          </div>
        </div>

        <div className="lala-slider">
          <div className="lala-slider__track">
            <div
              className="lala-slider__range"
              style={{
                left: `${leftPercent}%`,
                right: `${rightPercent}%`,
              }}
            />
          </div>
          <input
            type="range"
            min={minLimit}
            max={maxLimit}
            value={currentMin}
            onChange={(e) => handleMinPriceChange(e.target.value)}
            className="lala-slider__input lala-slider__input--min"
            style={{ zIndex: currentMin > minLimit + span * 0.85 ? 5 : 3 }}
            aria-label="Минимальная цена"
          />
          <input
            type="range"
            min={minLimit}
            max={maxLimit}
            value={currentMax}
            onChange={(e) => handleMaxPriceChange(e.target.value)}
            className="lala-slider__input lala-slider__input--max"
            style={{ zIndex: 4 }}
            aria-label="Максимальная цена"
          />
        </div>

        <div className="lala-price-bounds">
          <span>{currentMin}</span>
          <span>{currentMax}</span>
        </div>
      </AccordionSection>

      <AccordionSection title="Цвета" defaultOpen={true}>
        <div className="lala-checkbox-list">
          {AVAILABLE_COLORS.map((color) => {
            const checked = filters.colors.includes(color);
            return (
              <label key={color} className="lala-checkbox">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleToggleColor(color)}
                />
                <span className="lala-checkbox__box" />
                <span className="lala-checkbox__text">{color}</span>
              </label>
            );
          })}
        </div>
      </AccordionSection>

      <AccordionSection title="Размер" defaultOpen={true}>
        <div className="lala-checkbox-list">
          {AVAILABLE_SIZES.map((size) => {
            const checked = filters.sizes.includes(size);
            return (
              <label key={size} className="lala-checkbox">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleToggleSize(size)}
                />
                <span className="lala-checkbox__box" />
                <span className="lala-checkbox__text">{size}</span>
              </label>
            );
          })}
        </div>
      </AccordionSection>

      {!isMobileModal && (
        <button type="button" className="lala-filters__reset" onClick={onReset}>
          Сбросить
        </button>
      )}
    </aside>
  );
}

export default CatalogFilters;
