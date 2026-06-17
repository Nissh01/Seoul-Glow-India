import { Link } from "react-router-dom";
import "../../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__glow hero__glow--left" aria-hidden="true" />
      <div className="hero__glow hero__glow--right" aria-hidden="true" />

      <div className="hero__inner">
        <p className="hero__eyebrow">Seoul Glow India</p>
        <h1 id="hero-title" className="hero__title">
          Korean skincare, curated for India
        </h1>
        <p className="hero__subtitle">
          Discover gentle, effective K-beauty — cleansers, serums, sunscreens,
          and more — chosen for Indian skin and climate.
        </p>
        <div className="hero__actions">
          <Link to="/shop" className="hero__btn hero__btn--primary">
            Shop all
          </Link>
          <Link
            to="/collections/cleansers"
            className="hero__btn hero__btn--secondary"
          >
            Explore cleansers
          </Link>
        </div>
      </div>
    </section>
  );
}
