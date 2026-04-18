import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";

export const ProductGrid = ({
  products,
  loading,
  selectedCategory,
  setSelectedCategory,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
}) => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [sectionFilter, setSectionFilter] = useState("all");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category))];
    return ["all", ...unique];
  }, [products]);

  const suggestions = useMemo(() => {
    if (!search.trim()) return [];
    return products
      .filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
      )
      .slice(0, 5);
  }, [products, search]);

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      const matchesSection =
        sectionFilter === "all" || product.section === sectionFilter;

      return matchesSearch && matchesCategory && matchesSection;
    });

    if (sortBy === "low-high") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filtered = [...filtered].sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return filtered;
  }, [products, search, selectedCategory, sortBy, sectionFilter]);

  return (
    <section className="section" id="products">
      <div className="container">
        <div className="section-heading">
          <h3>Featured Products</h3>
          <p>Search, filter and sort trending products</p>
        </div>

        <div className="products-toolbar">
          <div className="search-box-wrap">
            <input
              type="text"
              placeholder="Search products..."
              className="search-input"
              value={search}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => setSearch(e.target.value)}
            />

            {showSuggestions && suggestions.length > 0 && (
              <div className="suggestions-box">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    className="suggestion-item"
                    onClick={() => {
                      setSearch(item.title);
                      setShowSuggestions(false);
                    }}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="filter-row">
          {["all", "featured", "trending", "new-arrivals"].map((section) => (
            <button
              key={section}
              className={`filter-btn ${sectionFilter === section ? "active-filter" : ""}`}
              onClick={() => setSectionFilter(section)}
            >
              {section}
            </button>
          ))}
        </div>

        <div className="filter-row">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${
                selectedCategory === category ? "active-filter" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {!loading && filteredProducts.length === 0 && (
          <div className="empty-state">
            <h4>No products found</h4>
            <p>Try changing the search, section, or category filter.</p>
          </div>
        )}

        {loading ? (
          <div className="products-grid">
            {Array.from({ length: 8 }).map((_, index) => (
              <div className="product-card skeleton-card" key={index}>
                <div className="skeleton skeleton-image"></div>
                <div className="product-content">
                  <div className="skeleton skeleton-text short"></div>
                  <div className="skeleton skeleton-text"></div>
                  <div className="skeleton skeleton-text tiny"></div>
                  <div className="skeleton skeleton-btn"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                product={product}
                key={product.id}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
                isFavorite={isFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};