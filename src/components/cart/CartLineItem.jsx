import { Link } from "react-router-dom";
import { formatInr } from "../../data/products";
import { useCart } from "../../context/CartContext";

export default function CartLineItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const lineTotal = item.price * item.quantity;

  return (
    <li className="cart-line">
      <Link to={`/products/${item.handle}`} className="cart-line__media">
        <img src={item.image} alt={item.title} className="cart-line__image" />
      </Link>

      <div className="cart-line__body">
        <Link to={`/products/${item.handle}`} className="cart-line__title">
          {item.title}
        </Link>
        <p className="cart-line__category">{item.category}</p>
        <p className="cart-line__unit">{formatInr(item.price)} each</p>

        <div className="cart-line__actions">
          <div className="cart-line__qty">
            <button
              type="button"
              className="cart-line__qty-btn"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="cart-line__qty-value" aria-live="polite">
              {item.quantity}
            </span>
            <button
              type="button"
              className="cart-line__qty-btn"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="cart-line__remove"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      </div>

      <p className="cart-line__total">{formatInr(lineTotal)}</p>
    </li>
  );
}
