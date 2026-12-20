import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "Products" };

export default function Page() {
  return <PageStub title="Products" text="The full Polyset range is coming to this page soon." />;
}
