// Product data layer. Today this reads placeholder data below.
// In Phase 6 the same functions will read from Supabase, so pages will not need to change.

export type Category = {
  slug: string;
  name: string;
  note: string;
};

export type Product = {
  slug: string;
  name: string;
  categorySlug: string;
  description: string | null; // null = not provided yet
  priceInr: number | null; // null = not provided yet
  images: string[]; // empty = show placeholder
};

// Category groupings come from the product range text on the old polyset.net homepage.
export const categories: Category[] = [
  { slug: "living-room", name: "Living room", note: "Tables and chairs" },
  { slug: "bathroom", name: "Bathroom", note: "Laundry baskets and dustbins" },
  { slug: "kitchen", name: "Kitchen", note: "Modular storage containers" },
  { slug: "on-the-go", name: "On the go", note: "BPA free bottles and tiffins" },
];

// PLACEHOLDER DATA. The four names appear on the old polyset.net homepage.
// TODO: client to confirm which category each product belongs to, and supply
// real descriptions, prices and photos. Do not publish these assignments as fact.
export const products: Product[] = [
  { slug: "ultra-soap-case", name: "Ultra Soap Case", categorySlug: "bathroom", description: null, priceInr: null, images: [] },
  { slug: "crush-juicer", name: "Crush Juicer", categorySlug: "kitchen", description: null, priceInr: null, images: [] },
  { slug: "polar-jug", name: "Polar Jug", categorySlug: "kitchen", description: null, priceInr: null, images: [] },
  { slug: "ocean-bottle", name: "Ocean Bottle", categorySlug: "on-the-go", description: null, priceInr: null, images: [] },
];

export function getCategories(): Category[] {
  return categories;
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProducts(categorySlug?: string): Product[] {
  return categorySlug ? products.filter((p) => p.categorySlug === categorySlug) : products;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(priceInr: number | null): string {
  if (priceInr === null) return "Price to be confirmed";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(priceInr);
}
