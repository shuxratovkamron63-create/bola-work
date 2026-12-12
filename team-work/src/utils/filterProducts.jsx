/**
 * Shared filtering & sorting helper used by CatalogPage and SearchResultsPage.
 */
export function getPriceBounds(products) {
  if (!products || products.length === 0) {
    return { min: 0, max: 3000 };
  }
  const prices = products.map((p) => p.price);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}

export function filterAndSortProducts({
  products,
  categories = [],
  filters,
  searchQuery = '',
  sortBy = 'default',
}) {
  const q = searchQuery.trim().toLowerCase();

  // Build quick lookup map for category/subcategory names
  const categoryNameById = {};
  const subcategoryNameById = {};
  categories.forEach((cat) => {
    categoryNameById[cat.id] = cat.name.toLowerCase();
    (cat.subcategories || []).forEach((sub) => {
      subcategoryNameById[sub.id] = sub.name.toLowerCase();
    });
  });

  const filtered = products.filter((product) => {
    // 1. Search query filter
    if (q) {
      const nameMatch = product.name.toLowerCase().includes(q);
      const subMatch = (subcategoryNameById[product.subcategoryId] || '').includes(q);
      const catMatch = (categoryNameById[product.categoryId] || '').includes(q);
      if (!nameMatch && !subMatch && !catMatch) {
        return false;
      }
    }

    // 2. Category / Subcategory filter
    if (filters?.subcategoryId) {
      if (product.subcategoryId !== filters.subcategoryId) return false;
    } else if (filters?.categoryId) {
      if (product.categoryId !== filters.categoryId) return false;
    }

    // 3. Price range filter
    if (typeof filters?.minPrice === 'number' && product.price < filters.minPrice) {
      return false;
    }
    if (typeof filters?.maxPrice === 'number' && product.price > filters.maxPrice) {
      return false;
    }

    // 4. Color filter
    if (filters?.colors && filters.colors.length > 0) {
      if (!filters.colors.includes(product.color)) return false;
    }

    // 5. Size filter
    if (filters?.sizes && filters.sizes.length > 0) {
      const hasAnySize = (product.sizes || []).some((size) => filters.sizes.includes(size));
      if (!hasAnySize) return false;
    }

    return true;
  });

  // Sort results
  const sorted = [...filtered];
  switch (sortBy) {
    case 'price_asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'name_asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
      break;
    case 'availability': {
      const rank = { 'В наличии': 0, 'На складе': 1, 'Нет в наличии': 2 };
      sorted.sort((a, b) => (rank[a.status] ?? 3) - (rank[b.status] ?? 3));
      break;
    }
    default:
      break;
  }

  return sorted;
}
