import { getCurrentUser } from "@/lib/auth";
import { Button, Field, PageHeader, TextInput } from "@/components/ui";
import { loginAction } from "./actions";
import { redirect } from "next/navigation";

export const metadata = { title: "Staff login" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getCurrentUser();
  if (user) redirect("/admin");
  const params = await searchParams;

  return (
    <div className="flex min-h-full items-center justify-center bg-forest-deep px-4 py-16">
      <div className="w-full max-w-md rounded-2xl bg-paper p-8">
        <p className="serif text-2xl text-forest">Turnkey</p>
        <PageHeader
          title="Staff login"
          description="Internal catalog, CRM, and validation desk."
        />
        {params.error ? (
          <p className="mb-4 rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">
            Email or password is wrong.
          </p>
        ) : null}
        <form action={loginAction} className="space-y-4">
          <Field label="Email">
            <TextInput name="email" type="email" required defaultValue="admin@turnkey.local" />
          </Field>
          <Field label="Password">
            <TextInput name="password" type="password" required defaultValue="turnkey-admin" />
          </Field>
          <Button type="submit" className="w-full">
            Sign in
          </Button>
        </form>
        <p className="mt-6 text-xs text-muted">
          Local default: admin@turnkey.local / turnkey-admin. Change after first run.
        </p>
        <a href="/" className="mt-4 inline-block text-sm text-forest hover:underline">
          Back to catalog
        </a>
      </div>
    </div>
  );
}
