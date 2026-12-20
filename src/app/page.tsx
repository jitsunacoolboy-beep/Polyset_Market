import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { featuredProducts, roomCategories, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <Container className="grid items-center gap-12 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
          <div>
            <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-tight">
              Houseware for every room, since {site.foundedYear}.
            </h1>
            <p className="mt-8 max-w-lg text-lg text-muted">
              Furniture, kitchen storage, bathroom essentials, bottles and tiffins for
              everyday life.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/products">Browse products</Button>
              <Button href="/enquiry" variant="secondary">
                Bulk enquiry
              </Button>
            </div>
          </div>
          <PlaceholderImage label="Hero image" className="aspect-[4/5] md:aspect-[5/6]" />
        </Container>
      </section>

      {/* Rooms */}
      <section aria-labelledby="rooms-heading" className="py-20 md:py-28">
        <Container>
          <h2 id="rooms-heading" className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Shop by room
          </h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {roomCategories.map((c) => (
              <li key={c.name}>
                <Link href={c.href} className="group block">
                  <PlaceholderImage label={c.name} className="aspect-[3/4]" />
                  <p className="mt-4 text-lg font-medium group-hover:underline group-hover:decoration-brand group-hover:decoration-2 group-hover:underline-offset-4">
                    {c.name}
                  </p>
                  <p className="text-sm text-muted">{c.note}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Featured products */}
      <section aria-labelledby="featured-heading" className="bg-surface py-20 md:py-28">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 id="featured-heading" className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              Featured products
            </h2>
            <Link href="/products" className="hidden text-sm underline decoration-brand decoration-2 underline-offset-8 sm:block">
              See all products
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {featuredProducts.map((p) => (
              <li key={p.name}>
                <Link href={p.href} className="group block">
                  <PlaceholderImage label={p.name} className="aspect-square" />
                  <p className="mt-4 font-medium group-hover:underline group-hover:decoration-brand group-hover:decoration-2 group-hover:underline-offset-4">
                    {p.name}
                  </p>
                  <p className="text-sm text-muted">Details coming soon</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Bulk enquiries */}
      <section aria-labelledby="bulk-heading" className="bg-brand text-white">
        <Container className="grid items-center gap-8 py-16 md:grid-cols-[1.4fr_1fr] md:py-20">
          <div>
            <h2 id="bulk-heading" className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              Buying for a shop or distributing Polyset?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/90">
              Send us a bulk or distributor enquiry and our team will get back to you.
            </p>
          </div>
          <div className="md:justify-self-end">
            <Button href="/enquiry" variant="light">
              Send a bulk enquiry
            </Button>
          </div>
        </Container>
      </section>

      {/* Story */}
      <section aria-labelledby="story-heading" className="py-20 md:py-28">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <h2 id="story-heading" className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Our story
          </h2>
          <div className="max-w-2xl space-y-5 text-lg">
            {/* TODO: client to confirm founder name and wording (from the old polyset.net site). */}
            <p>
              Polyset started in {site.foundedYear} in Mumbai as a small injection moulding
              plastics company, founded by Premraj Bafna.
            </p>
            <p className="text-muted">
              Over the decades it grew into a household products business with a pan-India
              presence.
            </p>
            <Link href="/about" className="inline-block underline decoration-brand decoration-2 underline-offset-8">
              Read more
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
