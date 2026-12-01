import { PublicShell } from "@/components/PublicShell";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-4xl">That page is not here.</h1>
        <p className="mt-4 text-muted">The link may be old, or the page moved. Start from home or services.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/services" variant="ghost">
            Explore services
          </Button>
        </div>
      </div>
    </PublicShell>
  );
}
