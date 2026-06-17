import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import ProductCard from "../components/main/ProductCard";
import NotifyMe from "../components/product/NotifyMe";
import ProductTabs from "../components/product/ProductTabs";
import { useCart } from "../context/CartContext";
import {
  formatInr,
  getProductByHandle,
  getRelatedProducts,
} from "../data/products";
import { getHandleForCategory } from "../lib/collections";
import "../styles/product-detail.css";

export default function ProductPage() {
  const { handle } = useParams();
  const product = getProductByHandle(handle);
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [handle]);

  if (!product) {
    return <Navigate to="/shop" replace />;
  }

  const isComingSoon = product.comingSoon || !product.available;
  const related = getRelatedProducts(product);
  const collectionHandle = getHandleForCategory(product.category);

  function handleAddToCart() {
    if (isComingSoon || adding) return;
    setAdding(true);
    addToCart(product);
    setTimeout(() => setAdding(false), 600);
  }

  return (
    <div className="pdp">
      <div className="pdp__inner">
        <nav className="pdp__breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          {collectionHandle ? (
            <>
              <Link to={`/collections/${collectionHandle}`}>
                {product.category}
              </Link>
              <span aria-hidden="true">/</span>
            </>
          ) : (
            <>
              <span>{product.category}</span>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="pdp__breadcrumb-current">{product.title}</span>
        </nav>

        <div className="pdp__layout">
          <div className="pdp__gallery">
            <img
              src={product.image}
              alt={product.title}
              className="pdp__image"
            />
            {isComingSoon && (
              <span className="pdp__badge">Coming soon</span>
            )}
          </div>

          <div className="pdp__info">
            <p className="pdp__brand">{product.brand}</p>
            <h1 className="pdp__title">{product.title}</h1>
            {product.volume && (
              <p className="pdp__volume">{product.volume}</p>
            )}

            <p
              className={`pdp__price ${isComingSoon ? "pdp__price--soon" : ""}`}
            >
              {formatInr(product.price)}
            </p>

            <p className="pdp__excerpt">{product.description}</p>

            {isComingSoon ? (
              <>
                <button type="button" className="pdp__cta pdp__cta--disabled" disabled>
                  Coming soon
                </button>
                <NotifyMe
                  productHandle={product.handle}
                  productTitle={product.title}
                />
              </>
            ) : (
              <button
                type="button"
                className="pdp__cta"
                onClick={handleAddToCart}
                disabled={adding}
              >
                {adding ? "Added to cart" : "Add to cart"}
              </button>
            )}

            <ul className="pdp__meta">
              <li>
                <span>Category</span>
                {collectionHandle ? (
                  <Link to={`/collections/${collectionHandle}`}>
                    {product.category}
                  </Link>
                ) : (
                  product.category
                )}
              </li>
              <li>
                <span>Brand</span>
                {product.brand}
              </li>
              <li>
                <span>Ships</span>
                Across India
              </li>
            </ul>
          </div>
        </div>

        <ProductTabs product={product} />

        {related.length > 0 && (
          <section className="pdp-related" aria-labelledby="related-title">
            <h2 id="related-title" className="pdp-related__title">
              You may also like
            </h2>
            <div className="pdp-related__grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {!isComingSoon && (
        <div className="pdp__sticky">
          <p className="pdp__sticky-price">{formatInr(product.price)}</p>
          <button
            type="button"
            className="pdp__cta pdp__cta--compact"
            onClick={handleAddToCart}
            disabled={adding}
          >
            {adding ? "Added" : "Add to cart"}
          </button>
        </div>
      )}
    </div>
  );
}
