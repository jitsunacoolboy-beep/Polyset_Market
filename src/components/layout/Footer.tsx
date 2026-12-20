import Link from "next/link";
import { mainNav, site } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const { contact } = site;
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight">Polyset</p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Houseware for every room, since {site.foundedYear}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold">For businesses</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/enquiry" className="text-muted hover:text-ink">
                Bulk and distributor enquiry
              </Link>
            </li>
          </ul>
        </div>

        <address className="text-sm not-italic text-muted">
          <h2 className="text-sm font-semibold text-ink">Contact</h2>
          <p className="mt-4">
            {contact.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p className="mt-3">
            <a href={contact.phoneHref} className="hover:text-ink">
              {contact.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${contact.email}`} className="hover:text-ink">
              {contact.email}
            </a>
          </p>
        </address>
      </Container>
      <div className="border-t border-line">
        <Container className="py-6 text-xs text-muted">
          © {site.foundedYear}–{site.copyrightYear} {contact.legalName} All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
