import Link from "next/link";
import { getCategories } from "@/lib/catalogue";

export function CategoryNav({ activeSlug }: { activeSlug?: string }) {
  const base = "inline-flex min-h-11 items-center rounded-full border px-5 text-sm transition-colors";
  const idle = "border-line hover:border-ink";
  const active = "border-ink bg-ink text-paper";
  return (
    <nav aria-label="Categories">
      <ul className="flex flex-wrap gap-3">
        <li>
          <Link href="/products" aria-current={!activeSlug ? "page" : undefined} className={`${base} ${!activeSlug ? active : idle}`}>
            All products
          </Link>
        </li>
        {getCategories().map((c) => (
          <li key={c.slug}>
            <Link
              href={`/category/${c.slug}`}
              aria-current={activeSlug === c.slug ? "page" : undefined}
              className={`${base} ${activeSlug === c.slug ? active : idle}`}
            >
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
