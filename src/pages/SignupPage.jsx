import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import AuthLayout, { AuthLink } from "../components/auth/AuthLayout";
import { useAuth } from "../context/AuthContext";

export default function SignupPage() {
  const { signup, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (isLoggedIn) {
    return <Navigate to="/account" replace />;
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const result = signup({
      name: form.name,
      email: form.email,
      phone: form.phone,
      password: form.password,
    });
    setLoading(false);

    if (result.success) {
      navigate("/account", { replace: true });
    } else {
      setError(result.error);
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join Seoul Glow for faster checkout and order tracking."
      footer={
        <>
          Already have an account? <AuthLink to="/login">Log in</AuthLink>
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="auth-form__label">
          Full name
          <input
            type="text"
            name="name"
            className="auth-form__input"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            required
          />
        </label>

        <label className="auth-form__label">
          Email
          <input
            type="email"
            name="email"
            className="auth-form__input"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </label>

        <label className="auth-form__label">
          Phone <span className="auth-form__optional">(optional)</span>
          <input
            type="tel"
            name="phone"
            className="auth-form__input"
            value={form.phone}
            onChange={handleChange}
            autoComplete="tel"
            placeholder="+91 98765 43210"
          />
        </label>

        <label className="auth-form__label">
          Password
          <div className="auth-form__password-wrap">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              className="auth-form__input"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              required
              minLength={6}
            />
            <button
              type="button"
              className="auth-form__toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </label>

        <label className="auth-form__label">
          Confirm password
          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            className="auth-form__input"
            value={form.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
        </label>

        {error && <p className="auth-form__error">{error}</p>}

        <button type="submit" className="auth-form__submit" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
}
