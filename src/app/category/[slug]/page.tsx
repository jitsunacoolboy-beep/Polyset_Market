import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CategoryNav } from "@/components/product/CategoryNav";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getCategories, getCategory, getProducts } from "@/lib/catalogue";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return { title: category.name, description: `Polyset ${category.name.toLowerCase()}: ${category.note.toLowerCase()}.` };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: category.name }]}
      />
      <Container className="py-12 md:py-16">
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{category.name}</h1>
        <p className="mt-4 text-lg text-muted">{category.note}</p>
        <div className="mt-8">
          <CategoryNav activeSlug={category.slug} />
        </div>
        <div className="mt-12">
          <ProductGrid products={getProducts(category.slug)} />
        </div>
      </Container>
    </>
  );
}
