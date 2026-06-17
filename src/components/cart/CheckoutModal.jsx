import { useState } from "react";
import { formatInr } from "../../data/products";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const ORDERS_KEY = "seoulglowindia-orders";

export default function CheckoutModal({ total, onClose, onSuccess }) {
  const { items, clearCart } = useCart();
  const { user } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: "",
  });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    const order = {
      id: `SGI-${Date.now()}`,
      createdAt: new Date().toISOString(),
      userId: user?.id || null,
      customer: {
        ...form,
        email: user?.email || "",
      },
      items,
      total,
    };

    try {
      const existing = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...existing]));
    } catch {
      localStorage.setItem(ORDERS_KEY, JSON.stringify([order]));
    }

    clearCart();
    onSuccess(order.id);
    onClose();
  }

  return (
    <div className="checkout-modal__backdrop" onClick={onClose} role="presentation">
      <div
        className="checkout-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
      >
        <h2 id="checkout-title" className="checkout-modal__title">
          Complete your order
        </h2>
        <p className="checkout-modal__text">
          {user
            ? `Checking out as ${user.email}`
            : "Enter your details — we'll confirm via phone or WhatsApp."}
        </p>

        <form className="checkout-modal__form" onSubmit={handleSubmit}>
          <label className="checkout-modal__label">
            Full name
            <input
              type="text"
              name="name"
              className="checkout-modal__input"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
            />
          </label>
          <label className="checkout-modal__label">
            Phone
            <input
              type="tel"
              name="phone"
              className="checkout-modal__input"
              value={form.phone}
              onChange={handleChange}
              autoComplete="tel"
            />
          </label>
          <label className="checkout-modal__label">
            Delivery address
            <textarea
              name="address"
              className="checkout-modal__textarea"
              value={form.address}
              onChange={handleChange}
              autoComplete="street-address"
            />
          </label>

          <p className="checkout-modal__total">Order total: {formatInr(total)}</p>

          {error && (
            <p className="checkout-modal__text" style={{ color: "#b91c1c" }}>
              {error}
            </p>
          )}

          <div className="checkout-modal__actions">
            <button type="button" className="checkout-modal__cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="checkout-modal__submit">
              Place order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
