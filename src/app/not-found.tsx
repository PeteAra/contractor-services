import { PublicShell } from "@/components/PublicShell";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-4xl">That page is not in the catalog.</h1>
        <p className="mt-4 text-muted">It may be unpublished, or the URL is wrong.</p>
        <Button href="/" className="mt-8">
          Back home
        </Button>
      </div>
    </PublicShell>
  );
}
