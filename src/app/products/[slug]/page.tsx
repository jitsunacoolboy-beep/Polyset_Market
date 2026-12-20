import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ProductGrid } from "@/components/product/ProductGrid";
import { formatPrice, getCategory, getProduct, getProducts } from "@/lib/catalogue";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.description ?? `${product.name} by Polyset.` };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const related = getProducts(product.categorySlug).filter((p) => p.slug !== product.slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          ...(category ? [{ label: category.name, href: `/category/${category.slug}` }] : []),
          { label: product.name },
        ]}
      />
      <Container className="grid gap-12 py-12 md:grid-cols-2 md:py-16">
        <PlaceholderImage label={product.name} className="aspect-square" />
        <div className="max-w-lg">
          {category && (
            <Link href={`/category/${category.slug}`} className="text-sm text-muted hover:text-ink hover:underline">
              {category.name}
            </Link>
          )}
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-xl">{formatPrice(product.priceInr)}</p>
          <p className="mt-6 text-muted">{product.description ?? "Full product details are coming soon."}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/enquiry">Ask about this product</Button>
            <Button href="/products" variant="secondary">
              Back to products
            </Button>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-line bg-surface py-16">
          <Container>
            <h2 id="related-heading" className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              More in {category?.name}
            </h2>
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
