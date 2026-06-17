import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const NOTIFY_KEY = "seoulglowindia-notify";

function saveNotifyRequest(handle, email) {
  try {
    const raw = localStorage.getItem(NOTIFY_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const entry = { handle, email, at: new Date().toISOString() };
    const filtered = list.filter(
      (item) => !(item.handle === handle && item.email === email)
    );
    localStorage.setItem(NOTIFY_KEY, JSON.stringify([entry, ...filtered]));
  } catch {
    localStorage.setItem(NOTIFY_KEY, JSON.stringify([{ handle, email }]));
  }
}

export default function NotifyMe({ productHandle, productTitle }) {
  const { user } = useAuth();
  const [email, setEmail] = useState(user?.email ?? "");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email.");
      return;
    }
    saveNotifyRequest(productHandle, trimmed);
    setSubmitted(true);
    setError("");
  }

  if (submitted) {
    return (
      <p className="pdp-notify pdp-notify--success">
        You&apos;re on the list — we&apos;ll email you when{" "}
        <strong>{productTitle}</strong> launches.
      </p>
    );
  }

  return (
    <form className="pdp-notify" onSubmit={handleSubmit}>
      <p className="pdp-notify__label">Get notified when this launches</p>
      <div className="pdp-notify__row">
        <input
          type="email"
          className="pdp-notify__input"
          placeholder="Your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          required
        />
        <button type="submit" className="pdp-notify__btn">
          Notify me
        </button>
      </div>
      {error && <p className="pdp-notify__error">{error}</p>}
    </form>
  );
}
