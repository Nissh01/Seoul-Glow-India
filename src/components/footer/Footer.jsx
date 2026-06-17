import { Link } from "react-router-dom";
import "../../styles/footer.css";

import { COLLECTIONS } from "../../lib/collections";

const SHOP_LINKS = [
  { label: "All products", href: "/shop" },
  ...COLLECTIONS.map((c) => ({
    label: c.label,
    href: `/collections/${c.handle}`,
  })),
  { label: "Cart", href: "/cart" },
];

const COMPANY_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Contact", href: "mailto:hello@seoulglowindia.com" },
  { label: "Log in", href: "/login" },
  { label: "Sign up", href: "/signup" },
];

const POLICY_LINKS = [
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Refund Policy", href: "/policies/refund" },
  { label: "Shipping Policy", href: "/policies/shipping" },
  { label: "Terms of Service", href: "/policies/terms" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              Seoul Glow India
            </Link>
            <p className="footer__tagline">
              Korean skincare, curated for India.
            </p>
            <div className="footer__social">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="mailto:hello@seoulglowindia.com"
                className="footer__social-link"
                aria-label="Email"
              >
                <EmailIcon />
              </a>
            </div>
          </div>

          <div className="footer__columns">
            <div className="footer__column">
              <h3 className="footer__heading">Shop</h3>
              <ul className="footer__links">
                {SHOP_LINKS.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__column">
              <h3 className="footer__heading">Company</h3>
              <ul className="footer__links">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__column">
              <h3 className="footer__heading">Policies</h3>
              <ul className="footer__links">
                {POLICY_LINKS.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Seoul Glow India. All rights reserved.
          </p>
          <p className="footer__note">Ships across India · Prices in INR</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }) {
  const isExternal =
    href.startsWith("mailto:") ||
    href.startsWith("http") ||
    href.startsWith("https");

  if (isExternal) {
    return (
      <a href={href} className="footer__link">
        {children}
      </a>
    );
  }

  return (
    <Link to={href} className="footer__link">
      {children}
    </Link>
  );
}

function InstagramIcon() {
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
        d="M13.5 3h-6A3.75 3.75 0 0 0 3.75 7.5v6A3.75 3.75 0 0 0 7.5 19.5h6a3.75 3.75 0 0 0 3.75-3.75v-6A3.75 3.75 0 0 0 13.5 3Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.125 7.125h.008v.008h-.008v-.008Z"
      />
    </svg>
  );
}

function EmailIcon() {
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
        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
      />
    </svg>
  );
}
