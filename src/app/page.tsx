import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { appName } from "@/lib/app-name";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{appName()}</h1>
        <p className="text-muted-foreground">
          Next.js and Supabase starter with email and password auth, row level
          security and CI deploys.
        </p>
      </div>

      {user ? (
        <div className="flex flex-col items-start gap-3 text-sm">
          <p>
            Signed in as <span className="font-medium">{user.email}</span>.
          </p>
          <Link
            className={buttonVariants({ variant: "outline" })}
            href="/dashboard"
          >
            Go to the dashboard
          </Link>
        </div>
      ) : (
        <div className="flex flex-col items-start gap-3 text-sm">
          <p>Not signed in.</p>
          <Link className={buttonVariants()} href="/login">
            Sign in
          </Link>
        </div>
      )}
    </main>
  );
}
