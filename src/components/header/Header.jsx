import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import "../../styles/header.css";

import { COLLECTIONS } from "../../lib/collections";
import "../../styles/header.css";

const NAV_LINKS = [
  { label: "Shop", to: "/shop" },
  { label: "About", to: "/about" },
];

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Header() {
  const { cartCount } = useCart();
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    setCollectionsOpen(false);
  }

  function handleLogout() {
    logout();
    closeMenu();
    setUserMenuOpen(false);
    navigate("/", { replace: true });
  }

  const firstName = user?.name?.split(" ")[0] || "Account";

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          Seoul Glow India
        </Link>

        <nav className="header__nav" aria-label="Main">
          <Link to="/shop" className="header__link">
            Shop
          </Link>

          <div
            className="header__dropdown"
            onMouseEnter={() => setCollectionsOpen(true)}
            onMouseLeave={() => setCollectionsOpen(false)}
          >
            <button
              type="button"
              className="header__link header__link--dropdown"
              aria-expanded={collectionsOpen}
              aria-haspopup="true"
              onClick={() => setCollectionsOpen((open) => !open)}
            >
              Collections
              <ChevronIcon />
            </button>
            {collectionsOpen && (
              <div className="header__dropdown-panel" role="menu">
                {COLLECTIONS.map((item) => (
                  <Link
                    key={item.handle}
                    to={`/collections/${item.handle}`}
                    className="header__dropdown-item"
                    role="menuitem"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <a href="/about" className="header__link">
            About
          </a>
        </nav>

        <div className="header__actions">
          {isLoggedIn ? (
            <div
              className="header__user"
              onMouseEnter={() => setUserMenuOpen(true)}
              onMouseLeave={() => setUserMenuOpen(false)}
            >
              <button
                type="button"
                className="header__user-btn"
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
                onClick={() => setUserMenuOpen((open) => !open)}
              >
                <span className="header__avatar" aria-hidden="true">
                  {getInitials(user.name)}
                </span>
                <span className="header__user-name">{firstName}</span>
                <ChevronIcon />
              </button>
              {userMenuOpen && (
                <div className="header__user-panel" role="menu">
                  <p className="header__user-email">{user.email}</p>
                  <Link
                    to="/account"
                    className="header__user-item"
                    role="menuitem"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    My account
                  </Link>
                  <button
                    type="button"
                    className="header__user-item header__user-item--logout"
                    role="menuitem"
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="header__auth">
              <Link to="/login" className="header__auth-link">
                Log in
              </Link>
              <Link to="/signup" className="header__auth-btn">
                Sign up
              </Link>
            </div>
          )}

          <Link
            to="/cart"
            className="header__cart"
            aria-label={`Cart, ${cartCount} items`}
          >
            <CartIcon />
            {cartCount > 0 && (
              <span className="header__cart-badge">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="header__menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        className={`header__mobile ${menuOpen ? "header__mobile--open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="header__mobile-nav" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="header__mobile-link"
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}

          <p className="header__mobile-label">Collections</p>
          {COLLECTIONS.map((item) => (
            <Link
              key={item.handle}
              to={`/collections/${item.handle}`}
              className="header__mobile-sublink"
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}

          <div className="header__mobile-auth">
            {isLoggedIn ? (
              <>
                <p className="header__mobile-user">
                  Signed in as <strong>{user.name}</strong>
                </p>
                <Link
                  to="/account"
                  className="header__mobile-auth-btn"
                  onClick={closeMenu}
                >
                  My account
                </Link>
                <button
                  type="button"
                  className="header__mobile-auth-link"
                  onClick={handleLogout}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="header__mobile-auth-link"
                  onClick={closeMenu}
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="header__mobile-auth-btn"
                  onClick={closeMenu}
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>

      {menuOpen && (
        <button
          type="button"
          className="header__overlay"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      )}
    </header>
  );
}

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="header__chevron"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
