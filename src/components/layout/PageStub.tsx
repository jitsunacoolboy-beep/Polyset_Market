import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

// Temporary page shown for sections we have not built yet.
export function PageStub({ title, text }: { title: string; text: string }) {
  return (
    <Container className="py-24 md:py-32">
      <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">{text}</p>
      <Button href="/" variant="secondary" className="mt-10">
        Back to home
      </Button>
    </Container>
  );
}
