import { useState } from "react";
import { Link } from "react-router-dom";
import { formatInr } from "../../data/products";
import { useCart } from "../../context/CartContext";
import "../../styles/cart.css";
import CartLineItem from "./CartLineItem";
import CheckoutModal from "./CheckoutModal";

const FREE_SHIPPING_MIN = 1499;
const SHIPPING_FEE = 99;

export default function CartPage() {
  const { items, cartCount, subtotal, clearCart } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const shipping = subtotal >= FREE_SHIPPING_MIN || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  if (orderId) {
    return (
      <div className="cart-page">
        <div className="cart-page__success">
          <span className="cart-page__success-icon" aria-hidden="true">
            ✓
          </span>
          <h1 className="cart-page__title">Order placed!</h1>
          <p className="cart-page__empty-text">
            Thank you. Your order <strong>{orderId}</strong> has been received.
            We&apos;ll contact you shortly to confirm delivery.
          </p>
          <Link to="/" className="cart-page__cta">
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-page__inner cart-page__inner--empty">
          <h1 className="cart-page__title">Your cart is empty</h1>
          <p className="cart-page__empty-text">
            Discover our curated K-beauty picks and build your routine.
          </p>
          <Link to="/" className="cart-page__cta">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page__inner">
        <div className="cart-page__header">
          <div>
            <h1 className="cart-page__title">Your cart</h1>
            <p className="cart-page__count">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </p>
          </div>
          <button type="button" className="cart-page__clear" onClick={clearCart}>
            Clear cart
          </button>
        </div>

        <div className="cart-page__layout">
          <ul className="cart-page__lines">
            {items.map((item) => (
              <CartLineItem key={item.id} item={item} />
            ))}
          </ul>

          <aside className="cart-summary">
            <h2 className="cart-summary__title">Order summary</h2>

            <div className="cart-summary__row">
              <span>Subtotal</span>
              <span>{formatInr(subtotal)}</span>
            </div>
            <div className="cart-summary__row">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? (
                  <span className="cart-summary__free">Free</span>
                ) : (
                  formatInr(shipping)
                )}
              </span>
            </div>
            {subtotal > 0 && subtotal < FREE_SHIPPING_MIN && (
              <p className="cart-summary__hint">
                Add {formatInr(FREE_SHIPPING_MIN - subtotal)} more for free
                shipping
              </p>
            )}

            <div className="cart-summary__row cart-summary__row--total">
              <span>Total</span>
              <span>{formatInr(total)}</span>
            </div>

            <p className="cart-summary__note">
              Taxes calculated at checkout. Prices in INR.
            </p>

            <button
              type="button"
              className="cart-summary__checkout"
              onClick={() => setCheckoutOpen(true)}
            >
              Proceed to checkout
            </button>
            <Link to="/" className="cart-summary__continue">
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>

      {checkoutOpen && (
        <CheckoutModal
          total={total}
          onClose={() => setCheckoutOpen(false)}
          onSuccess={setOrderId}
        />
      )}
    </div>
  );
}
