import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import ProductListing from "../components/main/ProductListing";
import { COLLECTION_BY_HANDLE } from "../lib/collections";

export default function CollectionPage() {
  const { handle } = useParams();
  const collection = handle ? COLLECTION_BY_HANDLE[handle] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [handle]);

  if (!collection) {
    return <Navigate to="/shop" replace />;
  }

  return (
    <ProductListing
      key={handle}
      defaultCategory={collection.category}
      pageTitle={collection.label}
      pageSubtitle={`Browse our ${collection.label.toLowerCase()} — curated K-beauty picks coming soon.`}
    />
  );
}
