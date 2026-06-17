import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formatInr } from "../data/products";
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

const ORDERS_KEY = "seoulglowindia-orders";

function loadUserOrders(userId, email) {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const orders = JSON.parse(raw);
    if (!Array.isArray(orders)) return [];
    return orders.filter(
      (o) => o.userId === userId || o.customer?.email === email
    );
  } catch {
    return [];
  }
}

export default function AccountPage() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const orders = loadUserOrders(user?.id, user?.email);

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    const result = updateProfile(form);
    setSaving(false);

    if (result.success) {
      setEditing(false);
      setError("");
    } else {
      setError(result.error);
    }
  }

  return (
    <div className="account-page">
      <div className="account-page__inner">
        <div className="account-page__header">
          <div>
            <p className="account-page__eyebrow">My account</p>
            <h1 className="account-page__title">
              Hello, {user?.name?.split(" ")[0]}
            </h1>
          </div>
          <button type="button" className="account-page__logout" onClick={handleLogout}>
            Log out
          </button>
        </div>

        <div className="account-page__grid">
          <section className="account-card">
            <div className="account-card__header">
              <h2 className="account-card__title">Profile</h2>
              {!editing && (
                <button
                  type="button"
                  className="account-card__edit"
                  onClick={() => setEditing(true)}
                >
                  Edit
                </button>
              )}
            </div>

            {editing ? (
              <form className="auth-form auth-form--compact" onSubmit={handleSave}>
                <label className="auth-form__label">
                  Full name
                  <input
                    type="text"
                    className="auth-form__input"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    required
                  />
                </label>
                <label className="auth-form__label">
                  Phone
                  <input
                    type="tel"
                    className="auth-form__input"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  />
                </label>
                <p className="account-card__email">Email: {user?.email}</p>
                {error && <p className="auth-form__error">{error}</p>}
                <div className="account-card__actions">
                  <button type="submit" className="auth-form__submit" disabled={saving}>
                    {saving ? "Saving…" : "Save changes"}
                  </button>
                  <button
                    type="button"
                    className="account-card__cancel"
                    onClick={() => {
                      setEditing(false);
                      setForm({ name: user?.name || "", phone: user?.phone || "" });
                      setError("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <dl className="account-card__details">
                <div>
                  <dt>Name</dt>
                  <dd>{user?.name}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{user?.email}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{user?.phone || "—"}</dd>
                </div>
              </dl>
            )}
          </section>

          <section className="account-card">
            <h2 className="account-card__title">Order history</h2>
            {orders.length === 0 ? (
              <p className="account-card__empty">
                No orders yet.{" "}
                <Link to="/" className="account-card__shop-link">
                  Start shopping
                </Link>
              </p>
            ) : (
              <ul className="account-orders">
                {orders.map((order) => (
                  <li key={order.id} className="account-order">
                    <div>
                      <p className="account-order__id">{order.id}</p>
                      <p className="account-order__date">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="account-order__meta">
                      <span>{order.items?.length || 0} items</span>
                      <span className="account-order__total">
                        {formatInr(order.total)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <Link to="/cart" className="account-page__cart-link">
          View cart →
        </Link>
      </div>
    </div>
  );
}
