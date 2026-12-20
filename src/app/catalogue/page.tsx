import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "Catalogue" };

export default function Page() {
  return <PageStub title="Catalogue" text="Our product catalogue will be available here soon." />;
}
