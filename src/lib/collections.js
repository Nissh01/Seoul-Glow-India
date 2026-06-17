export const COLLECTIONS = [
  { label: "Cleansers", handle: "cleansers", category: "Cleanser" },
  { label: "Serums", handle: "serums", category: "Serum" },
  { label: "Sunscreen", handle: "sunscreen", category: "Sunscreen" },
  { label: "Masks", handle: "masks", category: "Mask" },
  { label: "Moisturizers", handle: "moisturizers", category: "Moisturizer" },
  { label: "Bundles", handle: "bundles", category: "Bundle" },
];

export const COLLECTION_BY_HANDLE = Object.fromEntries(
  COLLECTIONS.map((c) => [c.handle, c])
);

export function getHandleForCategory(category) {
  return COLLECTIONS.find((c) => c.category === category)?.handle ?? null;
}

export function getCategoryForHandle(handle) {
  return COLLECTION_BY_HANDLE[handle]?.category ?? null;
}
