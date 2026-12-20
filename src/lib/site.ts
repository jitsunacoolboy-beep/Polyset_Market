// Single source of truth for site-wide facts.
// Everything here comes from the existing polyset.net site unless marked TODO.

export const site = {
  name: "Polyset",
  description:
    "Polyset makes furniture, kitchen storage, bathroom essentials, bottles and tiffins for everyday life. Founded in 1966 in Mumbai.",
  foundedYear: 1966,
  copyrightYear: 2026,
  contact: {
    legalName: "Polyset Pvt. Ltd.",
    addressLines: [
      "901-906, Cello Triumph, I.B. Patel Road",
      "Goregaon (East), Mumbai",
      "Maharashtra 400063",
    ],
    phone: "+91 226613 8000",
    phoneHref: "tel:+912266138000",
    email: "ppl@polyset.net",
  },
} as const;

export const mainNav = [
  { label: "Products", href: "/products" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Our story", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
