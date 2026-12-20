import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "Our story" };

export default function Page() {
  return <PageStub title="Our story" text="The Polyset story is being written for this page." />;
}
