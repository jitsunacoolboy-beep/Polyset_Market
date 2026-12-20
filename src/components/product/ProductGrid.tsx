import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/catalogue";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="rounded-sm border border-line bg-surface p-10">
        <p className="text-lg font-medium">No products here yet.</p>
        <p className="mt-2 max-w-md text-muted">
          We are still adding products to this category. Browse everything we have so far.
        </p>
        <Button href="/products" variant="secondary" className="mt-6">
          View all products
        </Button>
      </div>
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
