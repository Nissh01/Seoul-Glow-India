import { Link } from "react-router-dom";
import { formatInr } from "../../data/products";

export default function ProductCard({ product }) {
  const isComingSoon = product.comingSoon || !product.available;

  return (
    <article className={`product-card ${isComingSoon ? "product-card--soon" : ""}`}>
      <Link to={`/products/${product.handle}`} className="product-card__media">
        <img
          src={product.image}
          alt={product.title}
          className="product-card__image"
          loading="lazy"
        />
        {isComingSoon && (
          <span className="product-card__badge product-card__badge--soon">
            Coming soon
          </span>
        )}
      </Link>

      <div className="product-card__body">
        <p className="product-card__category">
          {product.brand ? `${product.brand} · ${product.category}` : product.category}
        </p>
        <Link to={`/products/${product.handle}`} className="product-card__title">
          {product.title}
        </Link>
        <div className="product-card__footer">
          <p
            className={`product-card__price ${isComingSoon ? "product-card__price--soon" : ""}`}
          >
            {formatInr(product.price)}
          </p>
          <Link
            to={`/products/${product.handle}`}
            className="product-card__add product-card__add--link"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
