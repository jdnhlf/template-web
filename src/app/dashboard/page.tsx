import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

async function signOut() {
  "use server";

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export default async function Dashboard() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Dashboard</CardTitle>
          <CardDescription>
            This page is protected by the proxy and re-checks the session on the
            server.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="space-y-1 text-sm">
            <dt className="font-medium">Email</dt>
            <dd className="text-muted-foreground">{user.email}</dd>
          </dl>

          <div className="mt-6 flex items-center gap-4 text-sm">
            <form action={signOut}>
              <Button type="submit">Sign out</Button>
            </form>
            <Link className="underline" href="/">
              Home
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
