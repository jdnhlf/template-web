import { LoginForm } from "./login-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function Login({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const nextParam = params.next;
  const next =
    typeof nextParam === "string" &&
    nextParam.startsWith("/") &&
    !nextParam.startsWith("//")
      ? nextParam
      : "/dashboard";

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-6 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>
            Sign in with the email and password of an account created in the
            Supabase dashboard. Self-service sign up is disabled.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm
            next={next}
            initialMessage={
              params.error === "confirmation"
                ? "That confirmation link could not be used. Try signing in again."
                : null
            }
          />
        </CardContent>
      </Card>
    </main>
  );
}
