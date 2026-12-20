import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CategoryNav } from "@/components/product/CategoryNav";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getProducts } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse Polyset furniture, kitchen storage, bathroom essentials, bottles and tiffins.",
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
      <Container className="py-12 md:py-16">
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Products</h1>
        <div className="mt-8">
          <CategoryNav />
        </div>
        <div className="mt-12">
          <ProductGrid products={getProducts()} />
        </div>
      </Container>
    </>
  );
}
