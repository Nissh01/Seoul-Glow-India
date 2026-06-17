import { useState } from "react";
import "../../styles/product-detail.css";

const TABS = [
  { id: "description", label: "Description" },
  { id: "howto", label: "How to use" },
  { id: "benefits", label: "Key benefits" },
];

export default function ProductTabs({ product }) {
  const [active, setActive] = useState("description");

  return (
    <div className="pdp-tabs">
      <div className="pdp-tabs__nav" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={`pdp-tabs__btn ${active === tab.id ? "pdp-tabs__btn--active" : ""}`}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="pdp-tabs__panel" role="tabpanel">
        {active === "description" && <p>{product.description}</p>}
        {active === "howto" && <p>{product.howToUse}</p>}
        {active === "benefits" && (
          <ul className="pdp-tabs__list">
            {product.benefits?.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
