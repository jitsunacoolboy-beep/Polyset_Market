import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return <PageStub title="Contact" text="Contact details and a message form are coming soon. Meanwhile, email ppl@polyset.net." />;
}
