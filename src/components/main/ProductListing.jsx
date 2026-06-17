import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CATEGORIES,
  PRODUCTS,
  SORT_OPTIONS,
  filterAndSortProducts,
} from "../../data/products";
import { getHandleForCategory } from "../../lib/collections";
import "../../styles/product-listing.css";
import ProductCard from "./ProductCard";

export default function ProductListing({
  defaultCategory = "All",
  pageTitle = "Explore all products",
  pageSubtitle = "Authentic K-beauty from COSRX, SKIN1004, Beauty of Joseon, and THE FACE SHOP — launching soon. Browse the full lineup below.",
}) {
  const navigate = useNavigate();
  const [category, setCategory] = useState(defaultCategory);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    setCategory(defaultCategory);
  }, [defaultCategory]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        category,
        search,
        inStockOnly,
        sort,
      }),
    [category, search, inStockOnly, sort]
  );

  function handleCategoryChange(cat) {
    setCategory(cat);

    if (cat === "All") {
      navigate("/shop");
      return;
    }

    const handle = getHandleForCategory(cat);
    if (handle) {
      navigate(`/collections/${handle}`);
    }
  }

  function clearFilters() {
    setCategory("All");
    setSearch("");
    setSort("featured");
    setInStockOnly(false);
    navigate("/shop");
  }

  const hasActiveFilters =
    category !== "All" || search.trim() !== "" || inStockOnly || sort !== "featured";

  return (
    <section
      id="products"
      className="product-listing"
      aria-labelledby="product-listing-title"
    >
      <div className="product-listing__inner">
        <div className="product-listing__header">
          <div>
            <p className="product-listing__eyebrow">Our collection</p>
            <h2 id="product-listing-title" className="product-listing__title">
              {pageTitle}
            </h2>
            <p className="product-listing__subtitle">{pageSubtitle}</p>
          </div>
          {category !== "All" && (
            <Link to="/shop" className="product-listing__view-all">
              View all
            </Link>
          )}
        </div>

        <div className="product-listing__toolbar">
          <div className="product-listing__search-wrap">
            <SearchIcon />
            <input
              type="search"
              className="product-listing__search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />
          </div>

          <div className="product-listing__controls">
            <label className="product-listing__sort-label">
              <span className="product-listing__sort-text">Sort by</span>
              <select
                className="product-listing__sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="product-listing__stock">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
              />
              <span>In stock only</span>
            </label>
          </div>
        </div>

        <div
          className="product-listing__filters"
          role="tablist"
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`product-listing__filter ${
                category === cat ? "product-listing__filter--active" : ""
              }`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="product-listing__meta">
          <p className="product-listing__count">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
            {category !== "All" ? ` in ${category}` : ""}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              className="product-listing__clear"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-listing__grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="product-listing__empty">
            <p>No products in this collection yet — check back soon.</p>
            <button
              type="button"
              className="product-listing__empty-btn"
              onClick={clearFilters}
            >
              View all products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="product-listing__search-icon"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
      />
    </svg>
  );
}
