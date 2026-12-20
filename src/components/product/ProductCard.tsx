import Link from "next/link";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { formatPrice, type Product } from "@/lib/catalogue";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <PlaceholderImage label={product.name} className="aspect-square" />
      <p className="mt-4 font-medium group-hover:underline group-hover:decoration-brand group-hover:decoration-2 group-hover:underline-offset-4">
        {product.name}
      </p>
      <p className="text-sm text-muted">{formatPrice(product.priceInr)}</p>
    </Link>
  );
}
